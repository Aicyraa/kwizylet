export interface ChatMessagePayload {
  role: 'user' | 'model';
  text: string;
}

export interface QuestionContextPayload {
  subjectLabel?: string;
  subjectDescription?: string;
  deckLabel: string;
  type: string;
  prompt: string;
  choices?: string[];
  expectedAnswer?: string;
  userAnswer?: string;
  isAnswered?: boolean;
  explanation?: string;
}

export interface ChatRequestBody {
  messages: ChatMessagePayload[];
  questionContext?: QuestionContextPayload;
}

export interface ChatHandlerResult {
  status: number;
  body: { reply?: string; error?: string };
}

interface GeminiPart {
  text?: string;
  thought?: boolean;
}

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: GeminiPart[];
    };
  }>;
  error?: {
    message?: string;
  };
}

const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';

function buildSystemInstruction(ctx?: QuestionContextPayload): string {
  const subjectLabel = ctx?.subjectLabel?.trim() || 'Study Quiz';
  const base = [
    `You are a concise, encouraging ${subjectLabel} study tutor.`,
    ...(ctx?.subjectDescription?.trim()
      ? [`Subject scope: ${ctx.subjectDescription.trim()}`]
      : []),
    'Use simple, plain words while keeping the exact technical meaning clear.',
    'Keep explanations clear, structured, and mobile-friendly (short paragraphs or brief bullet points).',
  ];

  if (!ctx || !ctx.prompt?.trim()) {
    return base.join('\n');
  }

  const lines: string[] = [
    ...base,
    '',
    '--- CURRENT QUIZ QUESTION CONTEXT ---',
    `Topic: ${ctx.deckLabel}`,
    `Format: ${ctx.type}`,
    `Question: ${ctx.prompt}`,
  ];

  if (ctx.choices && ctx.choices.length > 0) {
    lines.push(
      `Choices: ${ctx.choices
        .map((c, i) => `${String.fromCharCode(65 + i)}) ${c}`)
        .join(' | ')}`
    );
  }

  lines.push(`Student has already answered: ${ctx.isAnswered ? 'Yes' : 'No'}`);

  if (ctx.userAnswer) {
    lines.push(`Student's current answer: ${ctx.userAnswer}`);
  }

  if (ctx.isAnswered) {
    if (ctx.expectedAnswer) {
      lines.push(`Correct Answer: ${ctx.expectedAnswer}`);
    }
    if (ctx.explanation) {
      lines.push(`Official Explanation: ${ctx.explanation}`);
    }
    lines.push(
      'Help the student understand why the answer is right/wrong, clarify any confusion, or give a quick memory trick.'
    );
  } else {
    if (ctx.expectedAnswer) {
      lines.push(
        `Reference Answer (DO NOT reveal verbatim unless the student explicitly asks for the answer): ${ctx.expectedAnswer}`
      );
    }
    lines.push(
      'If the student asks for a hint or is confused, guide them step-by-step without spoiling the exact answer unless they explicitly ask you to reveal it.'
    );
  }

  return lines.join('\n');
}

function sanitizeMessages(messages: ChatMessagePayload[]): ChatMessagePayload[] {
  const merged: ChatMessagePayload[] = [];

  for (const raw of messages.slice(-12)) {
    const text = String(raw?.text ?? '').trim().slice(0, 4000);
    if (!text) continue;

    const role: 'user' | 'model' = raw?.role === 'model' ? 'model' : 'user';
    const prev = merged[merged.length - 1];
    if (prev && prev.role === role) {
      prev.text = `${prev.text}\n\n${text}`;
    } else {
      merged.push({ role, text });
    }
  }

  while (merged.length > 0 && merged[0].role !== 'user') {
    merged.shift();
  }

  return merged;
}

async function requestGemini(
  model: string,
  apiKey: string,
  payload: Record<string, unknown>
): Promise<{ status: number; data: GeminiResponse | null; rawText: string }> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify(payload),
  });

  const rawText = await response.text();
  let data: GeminiResponse | null = null;
  if (rawText) {
    try {
      data = JSON.parse(rawText) as GeminiResponse;
    } catch {
      data = null;
    }
  }

  return { status: response.status, data, rawText };
}

export async function handleChatRequest(
  rawBody: unknown,
  env: Record<string, string | undefined>
): Promise<ChatHandlerResult> {
  const apiKey = env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return {
      status: 503,
      body: {
        error:
          'GEMINI_API_KEY is not configured. Add it in Vercel Project Settings -> Environment Variables (or .env.local for local dev).',
      },
    };
  }

  let parsedBody: ChatRequestBody;
  try {
    parsedBody =
      typeof rawBody === 'string'
        ? (JSON.parse(rawBody) as ChatRequestBody)
        : (rawBody as ChatRequestBody);
  } catch {
    return {
      status: 400,
      body: { error: 'Invalid JSON request body.' },
    };
  }

  if (!parsedBody || !Array.isArray(parsedBody.messages) || parsedBody.messages.length === 0) {
    return {
      status: 400,
      body: { error: 'At least one chat message is required.' },
    };
  }

  const sanitizedMessages = sanitizeMessages(parsedBody.messages);
  if (sanitizedMessages.length === 0) {
    return {
      status: 400,
      body: { error: 'At least one non-empty user message is required.' },
    };
  }

  const configuredModel = env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL;

  const payload: Record<string, unknown> = {
    systemInstruction: {
      parts: [{ text: buildSystemInstruction(parsedBody.questionContext) }],
    },
    contents: sanitizedMessages.map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.text }],
    })),
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 2048,
    },
  };

  try {
    let result = await requestGemini(configuredModel, apiKey, payload);

    // Fallback to the current default model if a legacy configured model returns 404.
    if (result.status === 404 && configuredModel !== DEFAULT_GEMINI_MODEL) {
      result = await requestGemini(DEFAULT_GEMINI_MODEL, apiKey, payload);
    }

    if (result.status < 200 || result.status >= 300) {
      return {
        status: result.status,
        body: {
          error:
            result.data?.error?.message ||
            result.rawText.slice(0, 300) ||
            `Gemini API returned HTTP ${result.status}`,
        },
      };
    }

    const parts = result.data?.candidates?.[0]?.content?.parts ?? [];
    const replyText = parts
      .filter((part) => !part.thought && typeof part.text === 'string')
      .map((part) => part.text)
      .join('')
      .trim();

    if (!replyText) {
      return {
        status: 502,
        body: { error: 'Gemini returned an empty response. Please try again.' },
      };
    }

    return {
      status: 200,
      body: { reply: replyText },
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Network error calling Gemini API';
    return {
      status: 500,
      body: { error: message },
    };
  }
}

interface IncomingReq {
  method?: string;
  body?: unknown;
  on?: (event: string, cb: (chunk: Buffer) => void) => void;
}

interface OutgoingRes {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (data: string) => void;
}

export default async function handler(req: IncomingReq, res: OutgoingRes) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end(JSON.stringify({ error: 'Method not allowed. Use POST.' }));
    return;
  }

  let body = req.body;
  if (body === undefined && req.on) {
    body = await new Promise<string>((resolve, reject) => {
      const chunks: Buffer[] = [];
      req.on!('data', (chunk) => chunks.push(chunk));
      req.on!('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
      req.on!('error', reject);
    });
  }

  const result = await handleChatRequest(body, process.env);
  res.statusCode = result.status;
  res.end(JSON.stringify(result.body));
}

export interface ChatMessagePayload {
  role: 'user' | 'model';
  text: string;
}

export interface QuestionContextPayload {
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

function buildSystemInstruction(ctx?: QuestionContextPayload): string {
  const base = [
    'You are a concise, encouraging PEMBEDS (Embedded Systems & Robotics) study tutor.',
    'The student has a quiz tomorrow covering Week 1 (Introduction to Robotics), Week 2 (The Arduino Development Board), Week 3 (Embedded Systems), Week 4-5 (Arduino Uno with 7-Segment Display), and Week 6 (Arduino Uno with HC-SR04 Ultrasonic Sensor & LEDs).',
    'Keep explanations clear, structured, and mobile-friendly (short paragraphs or brief bullet points).',
  ];

  if (!ctx) {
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
    lines.push(`Choices: ${ctx.choices.map((c, i) => `${String.fromCharCode(65 + i)}) ${c}`).join(' | ')}`);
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
    lines.push('Help the student understand why the answer is right/wrong, clarify any confusion, or give a quick memory trick.');
  } else {
    if (ctx.expectedAnswer) {
      lines.push(`Reference Answer (DO NOT reveal verbatim unless the student explicitly asks for the answer): ${ctx.expectedAnswer}`);
    }
    lines.push('If the student asks for a hint or is confused, guide them step-by-step without spoiling the exact answer unless they explicitly ask you to reveal it.');
  }

  return lines.join('\n');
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

  const model = env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash';
  const recentMessages = parsedBody.messages.slice(-12);

  const generationConfig: Record<string, unknown> = {
    temperature: 0.4,
    maxOutputTokens: 1024,
  };

  if (/gemini-3/i.test(model)) {
    generationConfig.thinkingConfig = { thinkingLevel: 'MEDIUM' };
  } else if (/gemini-2\.5/i.test(model)) {
    generationConfig.thinkingConfig = { thinkingBudget: 2048 };
  }

  const payload = {
    systemInstruction: {
      parts: [{ text: buildSystemInstruction(parsedBody.questionContext) }],
    },
    contents: recentMessages.map((msg) => ({
      role: msg.role === 'model' ? 'model' : 'user',
      parts: [{ text: String(msg.text || '').slice(0, 4000) }],
    })),
    generationConfig,
  };

  try {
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

    const data = (await response.json()) as GeminiResponse;

    if (!response.ok) {
      return {
        status: response.status,
        body: {
          error: data.error?.message || `Gemini API returned HTTP ${response.status}`,
        },
      };
    }

    const parts = data.candidates?.[0]?.content?.parts ?? [];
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

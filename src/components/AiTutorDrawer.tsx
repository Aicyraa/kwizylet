import { useEffect, useRef, useState } from 'react';
import { Send, Trash2, X } from 'lucide-react';
import type { ChatMessage, QuizQuestion } from '../types/quiz';
import { DoodleSparkle } from './DoodleAccents';

interface AiTutorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  question: QuizQuestion | null;
  deckLabel: string;
  isAnswered: boolean;
  userAnswerSummary?: string;
}

const QUICK_CHIPS = [
  'Explain simply',
  'Give me a hint',
  'Memory trick',
];

function renderFormattedText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, lineIdx) => {
    const isBullet = /^\s*[-*]\s+/.test(line);
    const cleanLine = isBullet ? line.replace(/^\s*[-*]\s+/, '') : line;

    const tokens = cleanLine.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    const renderedTokens = tokens.map((token, tokIdx) => {
      if (token.startsWith('**') && token.endsWith('**')) {
        return (
          <strong key={tokIdx} className="font-bold">
            {token.slice(2, -2)}
          </strong>
        );
      }
      if (token.startsWith('`') && token.endsWith('`')) {
        return (
          <code
            key={tokIdx}
            className="px-1 py-0.5 rounded bg-[var(--card-alt)] text-[13px] font-mono"
          >
            {token.slice(1, -1)}
          </code>
        );
      }
      return <span key={tokIdx}>{token}</span>;
    });

    if (isBullet) {
      return (
        <div key={lineIdx} className="flex items-start gap-2 pl-1">
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-current opacity-60 shrink-0" />
          <span>{renderedTokens}</span>
        </div>
      );
    }

    if (!cleanLine.trim()) {
      return <div key={lineIdx} className="h-2" />;
    }

    return <p key={lineIdx}>{renderedTokens}</p>;
  });
}

function getExpectedAnswerSummary(q: QuizQuestion | null): string | undefined {
  if (!q) return undefined;
  if (q.type === 'multiple-choice' && q.choices && typeof q.correctIndex === 'number') {
    return q.choices[q.correctIndex];
  }
  if (q.type === 'identification' && q.answers) {
    return q.answers.join(' / ');
  }
  if (q.type === 'enumeration' && q.items) {
    return q.items.map((i) => i.label).join(', ');
  }
  return undefined;
}

export function AiTutorDrawer({
  isOpen,
  onClose,
  question,
  deckLabel,
  isAnswered,
  userAnswerSummary,
}: AiTutorDrawerProps) {
  const threadKey = question?.id ?? 'general';
  const [threads, setThreads] = useState<Record<string, ChatMessage[]>>({});
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const messages = threads[threadKey] ?? [];

  useEffect(() => {
    setError(null);
  }, [threadKey]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  if (!isOpen) return null;

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const activeThreadKey = threadKey;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...(threads[activeThreadKey] ?? []), userMsg];
    setThreads((prev) => ({ ...prev, [activeThreadKey]: nextMessages }));
    setInput('');
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, text: m.text })),
          questionContext: question
            ? {
                deckLabel,
                type: question.type,
                prompt: question.prompt,
                choices: question.choices,
                expectedAnswer: getExpectedAnswerSummary(question),
                userAnswer: userAnswerSummary,
                isAnswered,
                explanation: question.explanation,
              }
            : undefined,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || !data.reply) {
        setError(data.error || `Request failed (${response.status})`);
        return;
      }

      setThreads((prev) => ({
        ...prev,
        [activeThreadKey]: [
          ...(prev[activeThreadKey] ?? nextMessages),
          {
            id: `m-${Date.now()}`,
            role: 'model',
            text: data.reply!,
          },
        ],
      }));
    } catch {
      setError('Could not reach /api/chat. Check your connection or local dev server.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end bg-black/45 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
    >
      <aside
        className="w-full sm:w-[420px] h-[85dvh] sm:h-dvh bg-[var(--card)] border-t-2 sm:border-t-0 sm:border-l-2 border-[var(--border-ink)] rounded-t-3xl sm:rounded-none flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-4 py-3.5 border-b-2 border-dashed border-[var(--border-ink)]/25 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 sketch-pill bg-[#FEF08A] text-[var(--ink)] flex items-center justify-center shrink-0">
              <DoodleSparkle className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="font-hand font-bold text-lg text-[var(--ink)] leading-tight">
                Study Scratchpad AI
              </h3>
              <p className="font-hand text-xs text-[var(--ink-muted)] truncate">
                {question ? `${deckLabel} · ${question.type}` : 'General study help'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setThreads((prev) => {
                    const next = { ...prev };
                    delete next[threadKey];
                    return next;
                  });
                  setError(null);
                }}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--card-alt)] transition cursor-pointer"
                title="Clear chat"
                aria-label="Clear chat"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 sketch-pill flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--card-alt)] transition cursor-pointer"
              aria-label="Close AI Tutor"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Active Question Context */}
        {question && (
          <div className="px-4 py-2.5 bg-[var(--paper)] border-b border-[var(--border-ink)]/20">
            <p className="text-xs text-[var(--ink-muted)] line-clamp-2">
              <span className="font-hand font-bold text-sm text-[var(--ink)] mr-1">Card:</span>
              {question.prompt}
            </p>
          </div>
        )}

        {/* Ruled-Paper Messages Area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 ruled-paper">
          {messages.length === 0 && (
            <div className="py-8 text-center space-y-3.5">
              <p className="font-hand text-base text-[var(--ink-muted)] max-w-xs mx-auto">
                Stuck on a concept? Jot a question below or pick a quick prompt.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => sendMessage(chip)}
                    className="px-3.5 py-1.5 sketch-pill sketch-btn bg-[#FEF08A] text-[var(--ink)] font-hand text-sm font-bold cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] px-3.5 py-2.5 text-sm leading-relaxed space-y-1 sketch-pill shadow-[2px_2px_0px_var(--shadow-ink)] ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white border-blue-900'
                    : 'bg-[var(--paper)] text-[var(--ink)]'
                }`}
              >
                {msg.role === 'model' ? renderFormattedText(msg.text) : msg.text}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-[var(--paper)] sketch-pill px-4 py-3 flex items-center gap-1.5 shadow-[2px_2px_0px_var(--shadow-ink)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink-muted)] animate-bounce [animation-delay:-0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink-muted)] animate-bounce [animation-delay:-0.1s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink-muted)] animate-bounce" />
              </div>
            </div>
          )}

          {error && (
            <div className="sketch-card-alt px-3.5 py-2.5 text-xs bg-rose-50 text-rose-700">
              {error}
            </div>
          )}
        </div>

        {/* Quick Chips when conversation started */}
        {messages.length > 0 && (
          <div className="px-4 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar border-t border-dashed border-[var(--border-ink)]/20">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                disabled={isLoading}
                onClick={() => sendMessage(chip)}
                className="shrink-0 px-3 py-1 sketch-pill bg-[var(--paper)] text-[var(--ink)] font-hand text-xs font-bold hover:bg-[#FEF08A] transition cursor-pointer disabled:opacity-50"
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="p-3 border-t-2 border-dashed border-[var(--border-ink)]/25 flex items-center gap-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about this question..."
            className="flex-1 h-11 px-4 sketch-input text-base placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:ring-2 focus:ring-blue-500/35"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="w-11 h-11 sketch-pill sketch-btn bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shrink-0 disabled:opacity-40 cursor-pointer"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </aside>
    </div>
  );
}

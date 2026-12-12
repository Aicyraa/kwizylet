import { X } from 'lucide-react';
import type { CardProgress, QuizQuestion } from '../types/quiz';

interface QuestionNavigatorProps {
  isOpen: boolean;
  onClose: () => void;
  questions: QuizQuestion[];
  currentIndex: number;
  progress: Record<string, CardProgress>;
  onJumpTo: (index: number) => void;
}

export function QuestionNavigator({
  isOpen,
  onClose,
  questions,
  currentIndex,
  progress,
  onJumpTo,
}: QuestionNavigatorProps) {
  if (!isOpen) return null;

  let masteredCount = 0;
  let missedCount = 0;
  let unseenCount = 0;
  for (const q of questions) {
    const status = progress[q.id]?.status ?? 'unseen';
    if (status === 'correct') masteredCount++;
    else if (status === 'missed') missedCount++;
    else unseenCount++;
  }

  return (
    <div
      className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md sketch-card p-3.5 sm:p-5 max-h-[80dvh] flex flex-col gap-3 sm:gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-2 border-b-2 border-dashed border-[var(--border-ink)]/25">
          <div>
            <h3 className="font-hand text-lg sm:text-xl font-bold text-[var(--ink)]">
              Jump to Card
            </h3>
            <p className="font-hand text-[11px] sm:text-xs text-[var(--ink-muted)]">
              {questions.length} cards in this deck
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 sm:w-9 sm:h-9 sketch-pill flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--card-alt)] transition cursor-pointer"
            aria-label="Close navigator"
          >
            <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap font-hand text-[11px] sm:text-xs font-bold">
          <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1 sketch-pill bg-emerald-100 text-emerald-800">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-600" />
            Mastered ({masteredCount})
          </span>
          <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1 sketch-pill bg-amber-100 text-amber-800">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-500" />
            Missed ({missedCount})
          </span>
          <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1 sketch-pill bg-[var(--paper)] text-[var(--ink-muted)]">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-slate-400" />
            Unseen ({unseenCount})
          </span>
        </div>

        <div className="grid grid-cols-6 sm:grid-cols-7 gap-1.5 sm:gap-2 overflow-y-auto py-1 px-0.5">
          {questions.map((q, idx) => {
            const status = progress[q.id]?.status ?? 'unseen';
            const isCurrent = idx === currentIndex;

            let colorClass = 'bg-[var(--paper)] text-[var(--ink)]';
            if (status === 'correct') {
              colorClass = 'bg-emerald-100 text-emerald-900';
            } else if (status === 'missed') {
              colorClass = 'bg-amber-100 text-amber-900';
            }

            return (
              <button
                key={`${q.id}-${idx}`}
                type="button"
                onClick={() => {
                  onJumpTo(idx);
                  onClose();
                }}
                className={`h-9 sm:h-11 sketch-pill sketch-btn font-hand text-sm sm:text-base font-bold tabular-nums cursor-pointer ${colorClass} ${
                  isCurrent ? 'ring-2 ring-blue-600 ring-offset-1 ring-offset-[var(--card)]' : ''
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

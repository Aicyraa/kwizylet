import { useEffect } from 'react';
import { ChevronRight, X } from 'lucide-react';
import { DoodleCheck, DoodleCross, DoodleSparkle } from './DoodleAccents';

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  explanation: string;
  isCorrect: boolean;
  onAskAi: () => void;
  onNext?: () => void;
}

export function NoteModal({
  isOpen,
  onClose,
  explanation,
  isCorrect,
  onAskAi,
  onNext,
}: NoteModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md sketch-card p-3.5 sm:p-5 max-h-[80dvh] flex flex-col gap-3 sm:gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 pb-2 border-b-2 border-dashed border-[var(--border-ink)]/25">
          <div className="flex items-center gap-2 min-w-0">
            <h3 className="font-hand text-lg sm:text-xl font-bold text-[var(--ink)]">
              Study Note
            </h3>
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 sketch-pill font-hand text-[11px] sm:text-xs font-bold ${
                isCorrect
                  ? 'bg-emerald-100 text-emerald-900'
                  : 'bg-rose-100 text-rose-900'
              }`}
            >
              {isCorrect ? (
                <>
                  <DoodleCheck className="w-3 h-3 text-emerald-700" />
                  <span>Spot on</span>
                </>
              ) : (
                <>
                  <DoodleCross className="w-3 h-3 text-rose-600" />
                  <span>Review</span>
                </>
              )}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 sm:w-9 sm:h-9 sketch-pill flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--card-alt)] transition cursor-pointer shrink-0"
            aria-label="Close study note"
          >
            <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        <div className="ruled-paper bg-[var(--paper)]/75 border-2 border-dashed border-[var(--border-ink)]/35 rounded-xl sm:rounded-2xl p-3 sm:p-4 overflow-y-auto">
          <p className="text-xs sm:text-sm text-[var(--ink)] leading-relaxed">
            <span className="font-doodle font-bold text-base sm:text-lg mr-1.5 text-blue-700">
              Note:
            </span>
            {explanation}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => {
              onClose();
              onAskAi();
            }}
            className="h-9 sm:h-10 px-3 sm:px-3.5 sketch-pill sketch-btn bg-[#FEF08A] text-[var(--ink)] font-hand text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <DoodleSparkle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Still confused? Ask AI Tutor</span>
          </button>

          {onNext ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onNext();
              }}
              className="h-9 sm:h-10 px-3.5 sm:px-4 sketch-pill sketch-btn bg-blue-600 hover:bg-blue-700 text-white font-hand text-xs sm:text-sm font-bold inline-flex items-center gap-1 cursor-pointer ml-auto"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="h-9 sm:h-10 px-3.5 sm:px-4 sketch-pill sketch-btn bg-[var(--paper)] text-[var(--ink)] font-hand text-xs sm:text-sm font-bold cursor-pointer ml-auto"
            >
              Got it
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

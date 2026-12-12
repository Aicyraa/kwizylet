import { useEffect } from 'react';
import { AlertCircle, Plus, RotateCcw, Shuffle, Volume2, VolumeX, X } from 'lucide-react';
import type { QuestionType } from '../types/quiz';

interface CardConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  formatFilter: 'all' | QuestionType;
  onSelectFormat: (fmt: 'all' | QuestionType) => void;
  shuffle: boolean;
  onToggleShuffle: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  missedCount: number;
  missedOnly: boolean;
  onToggleMissedOnly: () => void;
  onResetProgress: () => void;
  onOpenNewCard: () => void;
}

const FORMAT_OPTIONS: Array<{ id: 'all' | QuestionType; label: string }> = [
  { id: 'all', label: 'All Formats' },
  { id: 'multiple-choice', label: 'Multiple Choice' },
  { id: 'identification', label: 'Identification' },
  { id: 'enumeration', label: 'Enumeration' },
];

export function CardConfigModal({
  isOpen,
  onClose,
  formatFilter,
  onSelectFormat,
  shuffle,
  onToggleShuffle,
  soundEnabled,
  onToggleSound,
  missedCount,
  missedOnly,
  onToggleMissedOnly,
  onResetProgress,
  onOpenNewCard,
}: CardConfigModalProps) {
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
        className="w-full sm:max-w-sm sketch-card p-3.5 sm:p-5 max-h-[82dvh] flex flex-col gap-3.5 sm:gap-4 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-2 border-b-2 border-dashed border-[var(--border-ink)]/25">
          <div>
            <h3 className="font-hand text-lg sm:text-xl font-bold text-[var(--ink)]">
              Card Config
            </h3>
            <p className="font-hand text-[11px] sm:text-xs text-[var(--ink-muted)]">
              Answer format &amp; study controls
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 sm:w-9 sm:h-9 sketch-pill flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--card-alt)] transition cursor-pointer"
            aria-label="Close card config"
          >
            <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        {/* Answer Format */}
        <section className="space-y-1.5 sm:space-y-2">
          <h4 className="font-doodle text-base sm:text-lg font-bold text-[var(--ink-muted)] px-0.5">
            Answer Format
          </h4>
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
            {FORMAT_OPTIONS.map((opt) => {
              const active = formatFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectFormat(opt.id)}
                  className={`h-8.5 sm:h-9.5 px-2.5 sketch-pill font-hand text-xs sm:text-sm transition cursor-pointer truncate ${
                    active
                      ? 'bg-[#FEF08A] text-[var(--ink)] font-bold shadow-[2px_2px_0px_var(--shadow-ink)]'
                      : 'bg-[var(--paper)]/70 text-[var(--ink-muted)] border-dashed hover:text-[var(--ink)]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Study Controls */}
        <section className="space-y-1.5 sm:space-y-2 pt-2.5 sm:pt-3 border-t-2 border-dashed border-[var(--border-ink)]/20">
          <h4 className="font-doodle text-base sm:text-lg font-bold text-[var(--ink-muted)] px-0.5">
            Study Controls
          </h4>
          <div className="space-y-1.5 sm:space-y-2">
            {missedCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  onToggleMissedOnly();
                  onClose();
                }}
                className={`w-full h-8.5 sm:h-9.5 px-3 sketch-pill font-hand text-xs sm:text-sm inline-flex items-center justify-between transition cursor-pointer ${
                  missedOnly
                    ? 'bg-amber-200 text-[var(--ink)] font-bold shadow-[2px_2px_0px_var(--shadow-ink)]'
                    : 'bg-[var(--paper)]/70 text-amber-800 border-dashed hover:bg-amber-50'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Missed Only</span>
                </span>
                <span className="font-mono text-[11px] sm:text-xs tabular-nums">
                  {missedCount}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onToggleShuffle}
              className={`w-full h-8.5 sm:h-9.5 px-3 sketch-pill font-hand text-xs sm:text-sm inline-flex items-center justify-between transition cursor-pointer ${
                shuffle
                  ? 'bg-blue-100 text-blue-900 font-bold shadow-[2px_2px_0px_var(--shadow-ink)]'
                  : 'bg-[var(--paper)]/70 text-[var(--ink)] border-dashed hover:bg-[var(--card)]'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Shuffle className="w-3.5 h-3.5" />
                <span>Shuffle Cards</span>
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] opacity-75">
                {shuffle ? 'ON' : 'OFF'}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              className={`w-full h-8.5 sm:h-9.5 px-3 sketch-pill font-hand text-xs sm:text-sm inline-flex items-center justify-between transition cursor-pointer ${
                soundEnabled
                  ? 'bg-emerald-100 text-emerald-950 font-bold shadow-[2px_2px_0px_var(--shadow-ink)]'
                  : 'bg-[var(--paper)]/70 text-[var(--ink-muted)] border-dashed hover:bg-[var(--card)]'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                {soundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5" />
                )}
                <span>Sound Effects</span>
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] opacity-75">
                {soundEnabled ? 'ON' : 'OFF'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                onResetProgress();
                onClose();
              }}
              className="w-full h-8.5 sm:h-9.5 px-3 sketch-pill font-hand text-xs sm:text-sm inline-flex items-center gap-2 bg-[var(--paper)]/70 text-[var(--ink-muted)] border-dashed hover:text-[var(--ink)] hover:bg-[var(--card)] transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Progress</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenNewCard();
              }}
              className="w-full h-8.5 sm:h-9.5 px-3 sketch-pill sketch-btn bg-[var(--card)] text-[var(--ink)] font-hand text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600" />
              <span>Add Custom Card</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

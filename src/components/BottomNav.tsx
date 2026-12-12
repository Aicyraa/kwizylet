import { ChevronLeft, ChevronRight, Grid3X3 } from 'lucide-react';
import { DoodleCheck, DoodleSparkle } from './DoodleAccents';

interface BottomNavProps {
  variant: 'desktop' | 'mobile';
  currentIndex: number;
  totalCount: number;
  canGoPrev: boolean;
  canGoNext: boolean;
  showCheckAction: boolean;
  canSubmitCheck: boolean;
  onPrev: () => void;
  onNext: () => void;
  onCheck: () => void;
  onOpenNavigator: () => void;
  onOpenAi: () => void;
}

export function BottomNav({
  variant,
  currentIndex,
  totalCount,
  canGoPrev,
  canGoNext,
  showCheckAction,
  canSubmitCheck,
  onPrev,
  onNext,
  onCheck,
  onOpenNavigator,
  onOpenAi,
}: BottomNavProps) {
  if (variant === 'desktop') {
    return (
      <div className="hidden sm:block mt-6 space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onPrev}
            disabled={!canGoPrev}
            className="h-10 px-4 sketch-pill sketch-btn bg-[var(--card)] text-[var(--ink)] font-hand text-base inline-flex items-center gap-1 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenNavigator}
              disabled={totalCount === 0}
              className="h-10 px-3.5 sketch-pill sketch-btn bg-[var(--card)] text-[var(--ink)] font-mono text-xs tabular-nums inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
            >
              <Grid3X3 className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
              <span>{totalCount > 0 ? `${Math.min(currentIndex + 1, totalCount)} / ${totalCount}` : '0 / 0'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenAi}
              className="h-10 px-4 sketch-pill sketch-btn bg-[#FEF08A] text-[var(--ink)] font-hand text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <DoodleSparkle className="w-4 h-4" />
              <span>Ask AI</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onNext}
            disabled={!canGoNext}
            className="h-10 px-5 sketch-pill sketch-btn bg-blue-600 hover:bg-blue-700 text-white font-hand text-base font-bold inline-flex items-center gap-1 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-center font-hand text-xs text-[var(--ink-muted)]">
          ← → flip cards · 1–4 pick choice · Enter next
        </p>
      </div>
    );
  }

  return (
    <nav className="sm:hidden fixed bottom-0 inset-x-0 z-20 bg-[var(--paper)]/95 backdrop-blur-sm border-t-2 border-dashed border-[var(--border-ink)]/30 pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-2xl mx-auto px-2.5 h-13 flex items-center justify-between gap-1.5">
        <button
          type="button"
          onClick={onPrev}
          disabled={!canGoPrev}
          className="w-9 h-9 sketch-pill sketch-btn bg-[var(--card)] text-[var(--ink)] inline-flex items-center justify-center disabled:opacity-40 disabled:pointer-events-none cursor-pointer shrink-0"
          aria-label="Previous question"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenNavigator}
            disabled={totalCount === 0}
            className="h-8.5 px-2.5 sketch-pill sketch-btn bg-[var(--card)] text-[var(--ink)] font-mono text-[11px] tabular-nums inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
            aria-label="Open question navigator"
          >
            <Grid3X3 className="w-3 h-3 text-[var(--ink-muted)]" />
            <span>{totalCount > 0 ? `${Math.min(currentIndex + 1, totalCount)}/${totalCount}` : '0/0'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenAi}
            className="h-8.5 px-2.5 sketch-pill sketch-btn bg-[#FEF08A] text-[var(--ink)] font-hand text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            aria-label="Ask AI Tutor"
          >
            <DoodleSparkle className="w-3 h-3" />
            <span>AI</span>
          </button>
        </div>

        {showCheckAction ? (
          <button
            type="button"
            onClick={onCheck}
            disabled={!canSubmitCheck}
            className="h-9 px-3 sketch-pill sketch-btn bg-blue-600 hover:bg-blue-700 text-white font-hand text-sm font-bold inline-flex items-center gap-1 disabled:opacity-40 disabled:pointer-events-none cursor-pointer shrink-0"
          >
            <DoodleCheck className="w-3.5 h-3.5" />
            <span>Check</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onNext}
            disabled={!canGoNext}
            className="h-9 px-3 sketch-pill sketch-btn bg-blue-600 hover:bg-blue-700 text-white font-hand text-sm font-bold inline-flex items-center gap-1 disabled:opacity-40 disabled:pointer-events-none cursor-pointer shrink-0"
            aria-label="Next question"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </nav>
  );
}

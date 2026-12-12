import { Settings } from 'lucide-react';

interface CardProgressRailProps {
  percent: number;
  current: number;
  total: number;
  onClick?: () => void;
  onOpenConfig: () => void;
  hasActiveFilters?: boolean;
}

export function CardProgressRail({
  percent,
  current,
  total,
  onClick,
  onOpenConfig,
  hasActiveFilters = false,
}: CardProgressRailProps) {
  const clamped = Math.min(100, Math.max(0, percent));

  return (
    <div className="w-7 sm:w-10 shrink-0 pt-1.5 sm:pt-2.5 pb-1 flex flex-col items-center gap-1.5 select-none">
      <button
        type="button"
        onClick={onOpenConfig}
        className="relative w-7 h-7 sm:w-9 sm:h-9 sketch-pill sketch-btn bg-[var(--card)] hover:bg-[#FEF08A] text-[var(--ink)] flex items-center justify-center cursor-pointer shrink-0"
        title="Card config (format, shuffle, sound, custom cards)"
        aria-label="Open card config"
      >
        <Settings className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        {hasActiveFilters && (
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-blue-600 border border-[var(--card)]"
          />
        )}
      </button>

      <span className="font-hand text-[10px] sm:text-xs font-bold text-[var(--ink)] tabular-nums">
        {Math.round(clamped)}%
      </span>

      <button
        type="button"
        onClick={onClick}
        className="flex-1 min-h-[100px] sm:min-h-[130px] w-3 sm:w-5 sketch-pill bg-[var(--card)] relative overflow-hidden shadow-[1.5px_1.5px_0px_var(--shadow-ink)] sm:shadow-[2px_2px_0px_var(--shadow-ink)] cursor-pointer group"
        title={`Progress: ${current} of ${total} cards (click to jump)`}
        aria-label={`Quiz progress ${Math.round(clamped)}%, card ${current} of ${total}. Click to jump to a question.`}
      >
        {/* Subtle ruler tick marks */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-1/4 border-t border-dashed border-[var(--border-ink)]/20 z-10 pointer-events-none"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 border-t border-dashed border-[var(--border-ink)]/25 z-10 pointer-events-none"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-3/4 border-t border-dashed border-[var(--border-ink)]/20 z-10 pointer-events-none"
        />

        {/* Pencil-hatched progress fill rising from bottom */}
        <div
          className="absolute inset-x-0 bottom-0 pencil-hatch border-t-2 border-[var(--border-ink)] transition-all duration-300 ease-out"
          style={{ height: `${clamped}%` }}
        />
      </button>

      <span className="font-mono text-[9px] sm:text-[10px] text-[var(--ink-muted)] tabular-nums">
        {current}/{total}
      </span>
    </div>
  );
}

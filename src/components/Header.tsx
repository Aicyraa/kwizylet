import { PanelLeft, Plus } from 'lucide-react';
import { DoodleLogo, DoodleSquiggle } from './DoodleAccents';

interface HeaderProps {
  subjectCode: string;
  onToggleSidebar: () => void;
  onOpenNewCard: () => void;
  masteredCount: number;
  totalCount: number;
  activeDeckShortLabel: string;
  activeFormatLabel?: string;
}

export function Header({
  subjectCode,
  onToggleSidebar,
  onOpenNewCard,
  masteredCount,
  totalCount,
  activeDeckShortLabel,
  activeFormatLabel,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 bg-[var(--paper)]/92 backdrop-blur-sm border-b-2 border-dashed border-[var(--border-ink)]/30">
      <div className="w-full px-2.5 sm:px-5 h-12 sm:h-15 flex items-center justify-between gap-1.5 sm:gap-2.5">
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="w-8 h-8 sm:w-9 sm:h-9 sketch-pill sketch-btn bg-[var(--card)] text-[var(--ink)] flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Toggle subjects sidebar"
            title="Toggle subjects & decks"
          >
            <PanelLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          <DoodleLogo className="w-7 h-7 sm:w-9 sm:h-9 shrink-0" />

          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <div className="leading-none min-w-0">
              <h1 className="font-doodle font-bold text-lg sm:text-2xl tracking-wide text-[var(--ink)] truncate">
                {subjectCode}
              </h1>
              <DoodleSquiggle className="w-11 sm:w-16 h-1.5 sm:h-2 text-blue-600 -mt-0.5" />
            </div>

            <span className="marker-highlight font-hand text-[11px] sm:text-sm font-semibold tabular-nums text-[var(--ink)] shrink-0">
              {masteredCount}/{totalCount}
              <span className="hidden sm:inline"> mastered</span>
            </span>

            <span className="hidden md:inline-flex items-center px-2.5 py-0.5 sketch-pill bg-[var(--card)] font-hand text-xs text-[var(--ink-muted)] shrink-0">
              {activeDeckShortLabel}
              {activeFormatLabel ? ` · ${activeFormatLabel}` : ''}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenNewCard}
            className="inline-flex items-center gap-1 h-8 sm:h-9 px-2.5 sm:px-3.5 sketch-pill sketch-btn bg-[var(--card)] text-[var(--ink)] font-hand text-xs sm:text-sm font-bold cursor-pointer"
            aria-label="Add custom card"
          >
            <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-600" />
            <span>Card</span>
          </button>
        </div>
      </div>
    </header>
  );
}

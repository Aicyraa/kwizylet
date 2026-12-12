import { PanelLeft, Plus } from 'lucide-react';
import { DoodleLogo, DoodleSquiggle } from './DoodleAccents';

interface HeaderProps {
  onToggleSidebar: () => void;
  onOpenNewCard: () => void;
  masteredCount: number;
  totalCount: number;
  activeDeckShortLabel: string;
  activeFormatLabel?: string;
}

export function Header({
  onToggleSidebar,
  onOpenNewCard,
  masteredCount,
  totalCount,
  activeDeckShortLabel,
  activeFormatLabel,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 bg-[var(--paper)]/92 backdrop-blur-sm border-b-2 border-dashed border-[var(--border-ink)]/30">
      <div className="w-full px-4 sm:px-5 h-15 flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="w-9 h-9 sketch-pill sketch-btn bg-[var(--card)] text-[var(--ink)] flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Toggle study decks sidebar"
            title="Toggle study decks"
          >
            <PanelLeft className="w-4 h-4" />
          </button>

          <DoodleLogo className="w-9 h-9 shrink-0" />

          <div className="flex items-center gap-2 min-w-0">
            <div className="leading-none">
              <h1 className="font-doodle font-bold text-2xl tracking-wide text-[var(--ink)] truncate">
                PEMBEDS
              </h1>
              <DoodleSquiggle className="w-16 h-2 text-blue-600 -mt-0.5" />
            </div>

            <span className="marker-highlight font-hand text-xs sm:text-sm font-semibold tabular-nums text-[var(--ink)] shrink-0">
              {masteredCount}/{totalCount}
              <span className="hidden sm:inline"> mastered</span>
            </span>

            <span className="hidden md:inline-flex items-center px-2.5 py-0.5 sketch-pill bg-[var(--card)] font-hand text-xs text-[var(--ink-muted)] shrink-0">
              {activeDeckShortLabel}
              {activeFormatLabel ? ` · ${activeFormatLabel}` : ''}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenNewCard}
            className="inline-flex items-center gap-1 h-9 px-3.5 sketch-pill sketch-btn bg-[var(--card)] text-[var(--ink)] font-hand text-sm font-bold cursor-pointer"
            aria-label="Add custom card"
          >
            <Plus className="w-3.5 h-3.5 text-blue-600" />
            <span>Card</span>
          </button>
        </div>
      </div>
    </header>
  );
}

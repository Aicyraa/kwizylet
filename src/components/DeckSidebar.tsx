import { useEffect } from 'react';
import { AlertCircle, Plus, RotateCcw, Shuffle, X } from 'lucide-react';
import type { DeckFilterId, DeckMeta, QuestionType } from '../types/quiz';

interface DeckSidebarProps {
  isDesktopOpen: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  decks: DeckMeta[];
  deckCounts: Record<DeckFilterId, number>;
  activeDeck: DeckFilterId;
  onSelectDeck: (id: DeckFilterId) => void;
  formatFilter: 'all' | QuestionType;
  onSelectFormat: (fmt: 'all' | QuestionType) => void;
  shuffle: boolean;
  onToggleShuffle: () => void;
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

function SidebarContent({
  decks,
  deckCounts,
  activeDeck,
  onSelectDeck,
  formatFilter,
  onSelectFormat,
  shuffle,
  onToggleShuffle,
  missedCount,
  missedOnly,
  onToggleMissedOnly,
  onResetProgress,
  onOpenNewCard,
  onAfterSelect,
}: Omit<DeckSidebarProps, 'isDesktopOpen' | 'isMobileOpen' | 'onCloseMobile'> & {
  onAfterSelect?: () => void;
}) {
  return (
    <div className="p-4 space-y-6">
      {/* Study Decks */}
      <section className="space-y-2">
        <h2 className="font-doodle text-lg font-bold text-[var(--ink-muted)] px-1">
          Study Decks
        </h2>
        <div className="space-y-1.5">
          {decks.map((deck) => {
            const count = deckCounts[deck.id] ?? 0;
            const isActive = activeDeck === deck.id;
            return (
              <button
                key={deck.id}
                type="button"
                onClick={() => {
                  onSelectDeck(deck.id);
                  onAfterSelect?.();
                }}
                className={`w-full px-3 py-2 sketch-pill text-left transition cursor-pointer flex items-center justify-between gap-2 ${
                  isActive
                    ? 'bg-[#FEF08A] text-[var(--ink)] font-bold shadow-[2px_2px_0px_var(--shadow-ink)]'
                    : 'bg-[var(--paper)]/70 text-[var(--ink)] border-dashed hover:bg-[var(--card)]'
                }`}
              >
                <span className="font-hand text-sm leading-tight truncate">{deck.label}</span>
                <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)] shrink-0">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Answer Format */}
      <section className="space-y-2 pt-3 border-t-2 border-dashed border-[var(--border-ink)]/20">
        <h2 className="font-doodle text-lg font-bold text-[var(--ink-muted)] px-1">
          Answer Format
        </h2>
        <div className="grid grid-cols-2 gap-1.5">
          {FORMAT_OPTIONS.map((opt) => {
            const active = formatFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectFormat(opt.id)}
                className={`h-9 px-2.5 sketch-pill font-hand text-xs sm:text-sm transition cursor-pointer truncate ${
                  active
                    ? 'bg-[var(--card)] text-[var(--ink)] font-bold shadow-[2px_2px_0px_var(--shadow-ink)]'
                    : 'bg-[var(--paper)]/60 text-[var(--ink-muted)] border-dashed hover:text-[var(--ink)]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Study Controls */}
      <section className="space-y-2 pt-3 border-t-2 border-dashed border-[var(--border-ink)]/20">
        <h2 className="font-doodle text-lg font-bold text-[var(--ink-muted)] px-1">
          Study Controls
        </h2>
        <div className="space-y-2">
          {missedCount > 0 && (
            <button
              type="button"
              onClick={() => {
                onToggleMissedOnly();
                onAfterSelect?.();
              }}
              className={`w-full h-9 px-3 sketch-pill font-hand text-sm inline-flex items-center justify-between transition cursor-pointer ${
                missedOnly
                  ? 'bg-amber-200 text-[var(--ink)] font-bold shadow-[2px_2px_0px_var(--shadow-ink)]'
                  : 'bg-[var(--paper)]/70 text-amber-800 border-dashed hover:bg-amber-50'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Missed Only</span>
              </span>
              <span className="font-mono text-xs tabular-nums">{missedCount}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleShuffle}
            className={`w-full h-9 px-3 sketch-pill font-hand text-sm inline-flex items-center justify-between transition cursor-pointer ${
              shuffle
                ? 'bg-blue-100 text-blue-900 font-bold shadow-[2px_2px_0px_var(--shadow-ink)]'
                : 'bg-[var(--paper)]/70 text-[var(--ink)] border-dashed hover:bg-[var(--card)]'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Shuffle className="w-3.5 h-3.5" />
              <span>Shuffle Cards</span>
            </span>
            <span className="font-mono text-[11px] opacity-75">{shuffle ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onResetProgress();
              onAfterSelect?.();
            }}
            className="w-full h-9 px-3 sketch-pill font-hand text-sm inline-flex items-center gap-2 bg-[var(--paper)]/70 text-[var(--ink-muted)] border-dashed hover:text-[var(--ink)] hover:bg-[var(--card)] transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Progress</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenNewCard();
              onAfterSelect?.();
            }}
            className="w-full h-9 px-3 sketch-pill sketch-btn bg-[var(--card)] text-[var(--ink)] font-hand text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-blue-600" />
            <span>Add Custom Card</span>
          </button>
        </div>
      </section>
    </div>
  );
}

export function DeckSidebar(props: DeckSidebarProps) {
  const { isDesktopOpen, isMobileOpen, onCloseMobile } = props;

  useEffect(() => {
    if (!isMobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobileOpen, onCloseMobile]);

  return (
    <>
      {/* Desktop Collapsible Docked Sidebar */}
      <aside
        aria-label="Study decks and filters"
        className={`hidden lg:flex flex-col shrink-0 transition-[width,opacity] duration-200 border-r-2 border-dashed border-[var(--border-ink)]/25 bg-[var(--card)]/75 backdrop-blur-xs sticky top-[62px] h-[calc(100dvh-62px)] overflow-y-auto ${
          isDesktopOpen ? 'w-[276px] opacity-100' : 'w-0 border-r-0 opacity-0 overflow-hidden'
        }`}
      >
        <SidebarContent {...props} />
      </aside>

      {/* Mobile / Tablet Slide-Over Drawer */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden flex bg-black/40 backdrop-blur-[2px] animate-fade-in"
          onClick={onCloseMobile}
        >
          <aside
            aria-label="Study decks and filters"
            className="w-[290px] max-w-[85vw] h-dvh bg-[var(--card)] border-r-2 border-[var(--border-ink)] shadow-2xl flex flex-col overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3.5 border-b-2 border-dashed border-[var(--border-ink)]/25 flex items-center justify-between">
              <span className="font-doodle text-2xl font-bold text-[var(--ink)]">
                Study Decks
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="w-8 h-8 sketch-pill flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--card-alt)] cursor-pointer"
                aria-label="Close study decks sidebar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <SidebarContent {...props} onAfterSelect={onCloseMobile} />
          </aside>
        </div>
      )}
    </>
  );
}

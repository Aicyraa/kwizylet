import { useEffect } from 'react';
import { BookOpen, X } from 'lucide-react';
import type { DeckFilterId, DeckMeta, SubjectMeta } from '../types/quiz';

interface DeckSidebarProps {
  isDesktopOpen: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  subjects: SubjectMeta[];
  activeSubjectId: string;
  subjectStats: Record<string, { total: number; mastered: number }>;
  onSelectSubject: (id: string) => void;
  decks: DeckMeta[];
  deckCounts: Record<DeckFilterId, number>;
  activeDeck: DeckFilterId;
  onSelectDeck: (id: DeckFilterId) => void;
}

function SidebarContent({
  subjects,
  activeSubjectId,
  subjectStats,
  onSelectSubject,
  decks,
  deckCounts,
  activeDeck,
  onSelectDeck,
  onAfterSelect,
}: Omit<DeckSidebarProps, 'isDesktopOpen' | 'isMobileOpen' | 'onCloseMobile'> & {
  onAfterSelect?: () => void;
}) {
  return (
    <div className="p-3 sm:p-4 pb-16 sm:pb-20 space-y-4 sm:space-y-5">
      {/* Available Subjects */}
      <section className="space-y-1.5 sm:space-y-2">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-doodle text-base sm:text-lg font-bold text-[var(--ink-muted)] inline-flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Subjects</span>
          </h2>
          <span className="font-mono text-[10px] sm:text-[11px] text-[var(--ink-muted)]">
            {subjects.length}
          </span>
        </div>

        <div className="space-y-1.5">
          {subjects.map((subject) => {
            const isActive = subject.id === activeSubjectId;
            const stats = subjectStats[subject.id] ?? {
              total: subject.questions.length,
              mastered: 0,
            };
            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => {
                  onSelectSubject(subject.id);
                  onAfterSelect?.();
                }}
                className={`w-full px-2.5 py-2 sm:px-3 sm:py-2.5 sketch-pill text-left transition cursor-pointer flex items-center justify-between gap-2 ${
                  isActive
                    ? 'bg-[#FEF08A] text-[var(--ink)] font-bold shadow-[2px_2px_0px_var(--shadow-ink)]'
                    : 'bg-[var(--paper)]/75 text-[var(--ink)] border-dashed hover:bg-[var(--card)]'
                }`}
              >
                <div className="min-w-0">
                  <div className="font-doodle text-base sm:text-lg font-bold leading-none text-[var(--ink)] truncate">
                    {subject.code}
                  </div>
                  <div className="font-hand text-[11px] sm:text-xs text-[var(--ink-muted)] leading-tight truncate mt-0.5">
                    {subject.name}
                  </div>
                </div>
                <span className="font-mono text-[10px] sm:text-[11px] tabular-nums px-1.5 py-0.5 sketch-pill bg-[var(--card)] text-[var(--ink-muted)] shrink-0">
                  {stats.mastered}/{stats.total}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Topics / Decks for Active Subject */}
      <section className="space-y-1.5 sm:space-y-2 pt-2.5 sm:pt-3 border-t-2 border-dashed border-[var(--border-ink)]/20">
        <h2 className="font-doodle text-base sm:text-lg font-bold text-[var(--ink-muted)] px-1">
          Topics
        </h2>
        <div className="space-y-1 sm:space-y-1.5">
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
                className={`w-full px-2.5 py-1.5 sm:px-3 sm:py-2 sketch-pill text-left transition cursor-pointer flex items-center justify-between gap-2 ${
                  isActive
                    ? 'bg-[#FEF08A] text-[var(--ink)] font-bold shadow-[2px_2px_0px_var(--shadow-ink)]'
                    : 'bg-[var(--paper)]/70 text-[var(--ink)] border-dashed hover:bg-[var(--card)]'
                }`}
              >
                <span className="font-hand text-xs sm:text-sm leading-tight truncate">
                  {deck.label}
                </span>
                <span className="font-mono text-[11px] sm:text-xs tabular-nums text-[var(--ink-muted)] shrink-0">
                  {count}
                </span>
              </button>
            );
          })}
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
        aria-label="Subjects and topics"
        className={`hidden lg:flex flex-col shrink-0 transition-[width,opacity] duration-200 border-r-2 border-dashed border-[var(--border-ink)]/25 bg-[var(--card)]/75 backdrop-blur-xs sticky top-0 h-dvh overflow-y-auto ${
          isDesktopOpen ? 'w-[280px] opacity-100' : 'w-0 border-r-0 opacity-0 overflow-hidden'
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
            aria-label="Subjects and topics"
            className="w-[252px] sm:w-[290px] max-w-[82vw] h-dvh bg-[var(--card)] border-r-2 border-[var(--border-ink)] shadow-2xl flex flex-col overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-3 py-2.5 sm:px-4 sm:py-3.5 border-b-2 border-dashed border-[var(--border-ink)]/25 flex items-center justify-between">
              <span className="font-doodle text-xl sm:text-2xl font-bold text-[var(--ink)]">
                Subjects &amp; Decks
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="w-7 h-7 sm:w-8 sm:h-8 sketch-pill flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--card-alt)] cursor-pointer"
                aria-label="Close subjects sidebar"
              >
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
            <SidebarContent {...props} onAfterSelect={onCloseMobile} />
          </aside>
        </div>
      )}
    </>
  );
}

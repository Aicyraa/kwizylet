import { useCallback, useEffect, useMemo, useState } from 'react';
import { RotateCcw, AlertCircle, Plus, PanelLeft, Settings } from 'lucide-react';
import { DEFAULT_SUBJECT_ID, SUBJECTS, getSubjectById } from './data/subjects';
import type {
  CardProgress,
  DeckFilterId,
  QuestionType,
  QuizQuestion,
} from './types/quiz';
import {
  loadCustomCards,
  loadPrefs,
  loadProgress,
  saveCustomCards,
  savePrefs,
  saveProgress,
} from './utils/storage';
import { gradeEnumeration, gradeIdentification } from './utils/grading';
import { playCompleteSound, playCorrectSound, playWrongSound } from './utils/sounds';
import { DeckSidebar } from './components/DeckSidebar';
import { QuestionCard, type QuestionAttemptState } from './components/QuestionCard';
import { BottomNav } from './components/BottomNav';
import { QuestionNavigator } from './components/QuestionNavigator';
import { AiTutorDrawer } from './components/AiTutorDrawer';
import { CardEditorModal } from './components/CardEditorModal';
import { CardProgressRail } from './components/CardProgressRail';
import { CardConfigModal } from './components/CardConfigModal';
import { NoteModal } from './components/NoteModal';
import { ConfettiBurst } from './components/ConfettiBurst';
import { DoodleRobot, DoodleTape } from './components/DoodleAccents';

function createInitialAttempt(question?: QuizQuestion): QuestionAttemptState {
  const enumCount =
    question?.type === 'enumeration'
      ? question.requiredCount ?? question.items?.length ?? 3
      : 0;
  return {
    isChecked: false,
    isCorrect: false,
    selectedChoiceIndex: null,
    idInput: '',
    enumInputs: Array.from({ length: enumCount }, () => ''),
    enumResult: null,
  };
}

function shuffleIds(ids: string[]): string[] {
  const arr = [...ids];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const ANCHORED_CHOICE_RE = /\b(all|none|both)\s+of\s+the\s+above\b/i;

function buildChoiceOrder(choices: string[]): number[] {
  const movable: number[] = [];
  const anchored: number[] = [];
  choices.forEach((choice, idx) => {
    if (ANCHORED_CHOICE_RE.test(choice)) {
      anchored.push(idx);
    } else {
      movable.push(idx);
    }
  });
  for (let i = movable.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [movable[i], movable[j]] = [movable[j], movable[i]];
  }
  return [...movable, ...anchored];
}

function buildChoiceOrderMap(
  queueIds: string[],
  lookup: Map<string, QuizQuestion>
): Record<number, number[]> {
  const map: Record<number, number[]> = {};
  queueIds.forEach((id, idx) => {
    const q = lookup.get(id);
    if (q?.type === 'multiple-choice' && q.choices) {
      map[idx] = buildChoiceOrder(q.choices);
    }
  });
  return map;
}

export default function App() {
  const [customCards, setCustomCards] = useState<QuizQuestion[]>(() => loadCustomCards());
  const [progress, setProgress] = useState<Record<string, CardProgress>>(() => loadProgress());

  const initialPrefs = useMemo(() => loadPrefs(), []);
  const [activeSubjectId, setActiveSubjectId] = useState<string>(() => {
    return SUBJECTS.some((s) => s.id === initialPrefs.subjectId)
      ? initialPrefs.subjectId
      : DEFAULT_SUBJECT_ID;
  });
  const [activeDeck, setActiveDeck] = useState<DeckFilterId>(initialPrefs.deckId);
  const [formatFilter, setFormatFilter] = useState<'all' | QuestionType>(initialPrefs.formatFilter);
  const [shuffle, setShuffle] = useState<boolean>(initialPrefs.shuffle);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(initialPrefs.soundEnabled ?? true);
  const [missedOnly, setMissedOnly] = useState<boolean>(false);

  const [queue, setQueue] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [attemptsBySlot, setAttemptsBySlot] = useState<Record<number, QuestionAttemptState>>({});
  const [retrySlots, setRetrySlots] = useState<Set<number>>(() => new Set());
  const [choiceOrderBySlot, setChoiceOrderBySlot] = useState<Record<number, number[]>>({});
  const [isDeckCompleted, setIsDeckCompleted] = useState<boolean>(false);
  const [confettiKey, setConfettiKey] = useState<number>(0);

  const [isNavigatorOpen, setIsNavigatorOpen] = useState(false);
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [isNoteOpen, setIsNoteOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<QuizQuestion | null>(null);
  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const activeSubject = useMemo(() => getSubjectById(activeSubjectId), [activeSubjectId]);

  const subjectCustomCards = useMemo(
    () => customCards.filter((c) => (c.subjectId ?? DEFAULT_SUBJECT_ID) === activeSubject.id),
    [customCards, activeSubject.id]
  );

  const allQuestions = useMemo(
    () => [...activeSubject.questions, ...subjectCustomCards],
    [activeSubject.questions, subjectCustomCards]
  );

  const subjectStats = useMemo(() => {
    const stats: Record<string, { total: number; mastered: number }> = {};
    for (const s of SUBJECTS) {
      const sCustom = customCards.filter((c) => (c.subjectId ?? DEFAULT_SUBJECT_ID) === s.id);
      const combined = [...s.questions, ...sCustom];
      stats[s.id] = {
        total: combined.length,
        mastered: combined.filter((q) => progress[q.id]?.status === 'correct').length,
      };
    }
    return stats;
  }, [customCards, progress]);

  const questionMap = useMemo(() => {
    const map = new Map<string, QuizQuestion>();
    for (const q of allQuestions) {
      map.set(q.id, q);
    }
    return map;
  }, [allQuestions]);

  // Persist prefs
  useEffect(() => {
    savePrefs({
      subjectId: activeSubject.id,
      deckId: activeDeck,
      formatFilter,
      shuffle,
      soundEnabled,
    });
  }, [activeSubject.id, activeDeck, formatFilter, shuffle, soundEnabled]);

  const deckCounts = useMemo(() => {
    const counts: Record<DeckFilterId, number> = {
      all: allQuestions.length,
    };
    for (const d of activeSubject.decks) {
      if (d.id !== 'all') {
        counts[d.id] = 0;
      }
    }
    for (const q of allQuestions) {
      counts[q.deckId] = (counts[q.deckId] ?? 0) + 1;
    }
    return counts;
  }, [allQuestions, activeSubject.decks]);

  const filteredQuestions = useMemo(() => {
    return allQuestions.filter((q) => {
      if (activeDeck !== 'all' && q.deckId !== activeDeck) return false;
      if (formatFilter !== 'all' && q.type !== formatFilter) return false;
      if (missedOnly && progress[q.id]?.status !== 'missed') return false;
      return true;
    });
  }, [allQuestions, activeDeck, formatFilter, missedOnly, progress]);

  const missedCountInScope = useMemo(() => {
    return allQuestions.filter((q) => {
      if (activeDeck !== 'all' && q.deckId !== activeDeck) return false;
      if (formatFilter !== 'all' && q.type !== formatFilter) return false;
      return progress[q.id]?.status === 'missed';
    }).length;
  }, [allQuestions, activeDeck, formatFilter, progress]);

  // Rebuild study queue when deck, format, shuffle, missedOnly, or customCards change
  const rebuildQueue = useCallback(() => {
    const baseIds = allQuestions
      .filter((q) => {
        if (activeDeck !== 'all' && q.deckId !== activeDeck) return false;
        if (formatFilter !== 'all' && q.type !== formatFilter) return false;
        if (missedOnly && progress[q.id]?.status !== 'missed') return false;
        return true;
      })
      .map((q) => q.id);

    const nextQueue = shuffle ? shuffleIds(baseIds) : baseIds;
    setQueue(nextQueue);
    setCurrentIndex(0);
    setAttemptsBySlot({});
    setRetrySlots(new Set());
    setChoiceOrderBySlot(buildChoiceOrderMap(nextQueue, questionMap));
    setIsDeckCompleted(false);
  }, [allQuestions, activeDeck, formatFilter, shuffle, missedOnly, progress, questionMap]);

  // Only auto-rebuild when filter/shuffle/customCards count changes, NOT on every progress tick
  useEffect(() => {
    const baseIds = filteredQuestions.map((q) => q.id);
    const nextQueue = shuffle ? shuffleIds(baseIds) : baseIds;
    setQueue(nextQueue);
    setCurrentIndex(0);
    setAttemptsBySlot({});
    setRetrySlots(new Set());
    setChoiceOrderBySlot(buildChoiceOrderMap(nextQueue, questionMap));
    setIsDeckCompleted(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSubject.id, activeDeck, formatFilter, shuffle, missedOnly, subjectCustomCards.length]);

  const queueQuestions = useMemo(
    () => queue.map((id) => questionMap.get(id)).filter((q): q is QuizQuestion => Boolean(q)),
    [queue, questionMap]
  );

  const rawCurrentQuestion = !isDeckCompleted ? queueQuestions[currentIndex] ?? null : null;

  const currentQuestion = useMemo(() => {
    if (!rawCurrentQuestion) return null;
    if (rawCurrentQuestion.type !== 'multiple-choice' || !rawCurrentQuestion.choices) {
      return rawCurrentQuestion;
    }
    const order = choiceOrderBySlot[currentIndex];
    if (!order || order.length !== rawCurrentQuestion.choices.length) {
      return rawCurrentQuestion;
    }
    const origChoices = rawCurrentQuestion.choices;
    const origCorrect = rawCurrentQuestion.correctIndex ?? 0;
    const newCorrectIndex = order.indexOf(origCorrect);
    return {
      ...rawCurrentQuestion,
      choices: order.map((i) => origChoices[i]),
      correctIndex: newCorrectIndex >= 0 ? newCorrectIndex : origCorrect,
    };
  }, [rawCurrentQuestion, choiceOrderBySlot, currentIndex]);

  const currentAttempt: QuestionAttemptState = useMemo(() => {
    if (!currentQuestion) return createInitialAttempt();
    return attemptsBySlot[currentIndex] ?? createInitialAttempt(currentQuestion);
  }, [attemptsBySlot, currentIndex, currentQuestion]);

  const deckLabelFor = useCallback(
    (deckId: QuizQuestion['deckId']) => {
      return activeSubject.decks.find((d) => d.id === deckId)?.shortLabel ?? deckId;
    },
    [activeSubject.decks]
  );

  const recordOutcome = useCallback(
    (questionId: string, isCorrect: boolean, slotIndex: number) => {
      setProgress((prev) => {
        const existing = prev[questionId];
        const next: Record<string, CardProgress> = {
          ...prev,
          [questionId]: {
            status: isCorrect ? 'correct' : 'missed',
            attempts: (existing?.attempts ?? 0) + 1,
            lastAnsweredAt: Date.now(),
          },
        };
        saveProgress(next);
        return next;
      });

      // Gizmo-style retry: if missed and not already queued ahead, re-insert 3 positions ahead
      if (!isCorrect) {
        setQueue((prevQueue) => {
          const alreadyAhead = prevQueue.slice(slotIndex + 1).includes(questionId);
          if (alreadyAhead) return prevQueue;
          const insertAt = Math.min(slotIndex + 4, prevQueue.length);
          const nextQueue = [...prevQueue];
          nextQueue.splice(insertAt, 0, questionId);
          setRetrySlots((prevRetries) => {
            const nextRetries = new Set<number>();
            prevRetries.forEach((s) => {
              nextRetries.add(s >= insertAt ? s + 1 : s);
            });
            nextRetries.add(insertAt);
            return nextRetries;
          });
          setChoiceOrderBySlot((prevOrders) => {
            const nextOrders: Record<number, number[]> = {};
            for (const [k, order] of Object.entries(prevOrders)) {
              const s = Number(k);
              nextOrders[s >= insertAt ? s + 1 : s] = order;
            }
            const q = questionMap.get(questionId);
            if (q?.type === 'multiple-choice' && q.choices) {
              nextOrders[insertAt] = buildChoiceOrder(q.choices);
            }
            return nextOrders;
          });
          return nextQueue;
        });
      }
    },
    [questionMap]
  );

  const handleSelectChoice = useCallback(
    (choiceIdx: number) => {
      if (!currentQuestion || currentAttempt.isChecked) return;
      const isCorrect = choiceIdx === currentQuestion.correctIndex;
      setAttemptsBySlot((prev) => ({
        ...prev,
        [currentIndex]: {
          ...createInitialAttempt(currentQuestion),
          isChecked: true,
          isCorrect,
          selectedChoiceIndex: choiceIdx,
        },
      }));
      recordOutcome(currentQuestion.id, isCorrect, currentIndex);
      if (soundEnabled) {
        if (isCorrect) playCorrectSound();
        else playWrongSound();
      }
    },
    [currentQuestion, currentAttempt.isChecked, currentIndex, recordOutcome, soundEnabled]
  );

  const handleCheckTextAnswer = useCallback(() => {
    if (!currentQuestion || currentAttempt.isChecked) return;

    if (currentQuestion.type === 'identification') {
      const res = gradeIdentification(
        currentAttempt.idInput,
        currentQuestion.answers ?? []
      );
      setAttemptsBySlot((prev) => ({
        ...prev,
        [currentIndex]: {
          ...currentAttempt,
          isChecked: true,
          isCorrect: res.isCorrect,
        },
      }));
      recordOutcome(currentQuestion.id, res.isCorrect, currentIndex);
      if (soundEnabled) {
        if (res.isCorrect) playCorrectSound();
        else playWrongSound();
      }
    } else if (currentQuestion.type === 'enumeration') {
      const res = gradeEnumeration(
        currentAttempt.enumInputs,
        currentQuestion.items ?? [],
        currentQuestion.requiredCount
      );
      setAttemptsBySlot((prev) => ({
        ...prev,
        [currentIndex]: {
          ...currentAttempt,
          isChecked: true,
          isCorrect: res.isCorrect,
          enumResult: res,
        },
      }));
      recordOutcome(currentQuestion.id, res.isCorrect, currentIndex);
      if (soundEnabled) {
        if (res.isCorrect) playCorrectSound();
        else playWrongSound();
      }
    }
  }, [currentQuestion, currentAttempt, currentIndex, recordOutcome, soundEnabled]);

  const handleOverrideCorrect = useCallback(() => {
    if (!currentQuestion || !currentAttempt.isChecked || currentAttempt.isCorrect) return;
    setAttemptsBySlot((prev) => ({
      ...prev,
      [currentIndex]: {
        ...currentAttempt,
        isCorrect: true,
      },
    }));
    recordOutcome(currentQuestion.id, true, currentIndex);
    if (soundEnabled) {
      playCorrectSound();
    }
  }, [currentQuestion, currentAttempt, currentIndex, recordOutcome, soundEnabled]);

  const goPrev = useCallback(() => {
    if (isDeckCompleted) {
      setIsDeckCompleted(false);
      setCurrentIndex(Math.max(0, queueQuestions.length - 1));
      return;
    }
    setCurrentIndex((i) => Math.max(0, i - 1));
  }, [isDeckCompleted, queueQuestions.length]);

  const goNext = useCallback(() => {
    if (queueQuestions.length === 0) return;
    if (currentIndex + 1 >= queueQuestions.length) {
      setIsDeckCompleted(true);
      setConfettiKey((k) => k + 1);
      if (soundEnabled) {
        playCompleteSound();
      }
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }, [currentIndex, queueQuestions.length, soundEnabled]);

  // Close note modal when changing cards, decks, or subjects
  useEffect(() => {
    setIsNoteOpen(false);
  }, [currentIndex, activeDeck, activeSubject.id]);

  // Desktop keyboard shortcuts (disabled inside inputs or when modal/drawer is open)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isAiOpen || isNavigatorOpen || isConfigOpen || isNoteOpen || isEditorOpen || isMobileSidebarOpen) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (!isDeckCompleted) goNext();
      } else if (
        currentQuestion?.type === 'multiple-choice' &&
        !currentAttempt.isChecked &&
        ['1', '2', '3', '4'].includes(e.key)
      ) {
        const idx = Number(e.key) - 1;
        if (currentQuestion.choices && idx < currentQuestion.choices.length) {
          e.preventDefault();
          handleSelectChoice(idx);
        }
      } else if (e.key === 'Enter' && currentAttempt.isChecked && !isDeckCompleted) {
        e.preventDefault();
        goNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isAiOpen,
    isNavigatorOpen,
    isConfigOpen,
    isNoteOpen,
    isEditorOpen,
    isMobileSidebarOpen,
    goPrev,
    goNext,
    isDeckCompleted,
    currentQuestion,
    currentAttempt.isChecked,
    handleSelectChoice,
  ]);

  const handleResetProgress = () => {
    setProgress((prev) => {
      const next = { ...prev };
      for (const q of filteredQuestions) {
        delete next[q.id];
      }
      saveProgress(next);
      return next;
    });
    setMissedOnly(false);
    rebuildQueue();
  };

  const handleSaveCustomCard = (card: QuizQuestion) => {
    setCustomCards((prev) => {
      const exists = prev.some((c) => c.id === card.id);
      const next = exists ? prev.map((c) => (c.id === card.id ? card : c)) : [...prev, card];
      saveCustomCards(next);
      return next;
    });
  };

  const handleDeleteCustomCard = (cardId: string) => {
    setCustomCards((prev) => {
      const next = prev.filter((c) => c.id !== cardId);
      saveCustomCards(next);
      return next;
    });
  };

  const showCheckAction =
    Boolean(currentQuestion) &&
    currentQuestion?.type !== 'multiple-choice' &&
    !currentAttempt.isChecked;

  const canSubmitCheck =
    currentQuestion?.type === 'identification'
      ? currentAttempt.idInput.trim().length > 0
      : currentQuestion?.type === 'enumeration'
      ? currentAttempt.enumInputs.some((v) => v.trim().length > 0)
      : false;

  const queueProgressPercent =
    queueQuestions.length > 0
      ? isDeckCompleted
        ? 100
        : ((currentIndex + 1) / queueQuestions.length) * 100
      : 0;

  const userAnswerSummary = useMemo(() => {
    if (!currentQuestion) return undefined;
    if (currentQuestion.type === 'multiple-choice' && currentAttempt.selectedChoiceIndex !== null) {
      return currentQuestion.choices?.[currentAttempt.selectedChoiceIndex];
    }
    if (currentQuestion.type === 'identification') {
      return currentAttempt.idInput.trim() || undefined;
    }
    if (currentQuestion.type === 'enumeration') {
      const filled = currentAttempt.enumInputs.map((v) => v.trim()).filter(Boolean);
      return filled.length > 0 ? filled.join(', ') : undefined;
    }
    return undefined;
  }, [currentQuestion, currentAttempt]);

  const handleToggleSidebar = useCallback(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches) {
      setIsDesktopSidebarOpen((v) => !v);
    } else {
      setIsMobileSidebarOpen((v) => !v);
    }
  }, []);

  const hasActiveFilters = formatFilter !== 'all' || shuffle || missedOnly;

  return (
    <div className="min-h-dvh flex flex-col paper-bg">
      <div className="flex-1 flex min-h-0">
        <DeckSidebar
          isDesktopOpen={isDesktopSidebarOpen}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
          subjects={SUBJECTS}
          activeSubjectId={activeSubject.id}
          subjectStats={subjectStats}
          onSelectSubject={(id) => {
            setActiveSubjectId(id);
            setActiveDeck('all');
            setMissedOnly(false);
          }}
          decks={activeSubject.decks}
          deckCounts={deckCounts}
          activeDeck={activeDeck}
          onSelectDeck={(id) => {
            setActiveDeck(id);
            setMissedOnly(false);
          }}
        />

        <main className="flex-1 min-w-0 flex flex-col px-2.5 sm:px-4 pt-14 pb-[calc(4rem+env(safe-area-inset-bottom))] sm:py-10">
          <div className="w-full max-w-2xl mx-auto my-auto">
        {queueQuestions.length === 0 ? (
          <div className="relative sketch-card p-5 sm:p-8 text-center space-y-3 sm:space-y-4">
            <button
              type="button"
              onClick={() => setIsConfigOpen(true)}
              className="absolute top-3 right-3 w-8 h-8 sketch-pill sketch-btn bg-[var(--paper)] hover:bg-[#FEF08A] text-[var(--ink)] flex items-center justify-center cursor-pointer"
              title="Card config"
              aria-label="Open card config"
            >
              <Settings className="w-3.5 h-3.5" />
            </button>

            <p className="font-hand text-lg sm:text-xl text-[var(--ink)]">
              {activeDeck === 'custom'
                ? 'No custom cards yet.'
                : missedOnly
                ? 'No missed cards in this filter!'
                : 'No questions match this filter.'}
            </p>
            <div className="flex items-center justify-center gap-2">
              {activeDeck === 'custom' && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingCard(null);
                    setIsEditorOpen(true);
                  }}
                  className="h-9 sm:h-10 px-3.5 sm:px-4 sketch-pill sketch-btn bg-blue-600 text-white font-hand text-sm sm:text-base font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  Create Custom Card
                </button>
              )}
              {(missedOnly || formatFilter !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setMissedOnly(false);
                    setFormatFilter('all');
                  }}
                  className="h-9 sm:h-10 px-3.5 sm:px-4 sketch-pill sketch-btn bg-[var(--paper)] text-[var(--ink)] font-hand text-sm sm:text-base cursor-pointer"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
        ) : isDeckCompleted ? (
          <div className="relative animate-card-enter pt-1.5 sm:pt-2.5">
            <DoodleTape className="w-16 h-4 sm:w-24 sm:h-6 mx-auto -mb-2 sm:-mb-3 relative z-10" />
            <div className="relative sketch-card p-4 sm:p-8 text-center space-y-3.5 sm:space-y-5">
              <button
                type="button"
                onClick={() => setIsConfigOpen(true)}
                className="absolute top-3 right-3 w-8 h-8 sketch-pill sketch-btn bg-[var(--paper)] hover:bg-[#FEF08A] text-[var(--ink)] flex items-center justify-center cursor-pointer"
                title="Card config"
                aria-label="Open card config"
              >
                <Settings className="w-3.5 h-3.5" />
              </button>

              <div className="w-12 h-12 sm:w-16 sm:h-16 sketch-pill bg-[#FEF08A] text-[var(--ink)] flex items-center justify-center mx-auto">
                <DoodleRobot className="w-8 h-8 sm:w-11 sm:h-11" />
              </div>
              <div className="space-y-1">
                <h2 className="font-hand text-2xl sm:text-3xl font-bold text-[var(--ink)]">
                  Deck Complete!
                </h2>
                <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
                  You&apos;ve gone through {queueQuestions.length} cards in{' '}
                  {activeSubject.decks.find((d) => d.id === activeDeck)?.label ?? activeSubject.name}.
                </p>
              </div>

              <div className="flex items-center justify-center gap-2 sm:gap-2.5 flex-wrap">
                <button
                  type="button"
                  onClick={rebuildQueue}
                  className="h-9 sm:h-11 px-4 sm:px-5 sketch-pill sketch-btn bg-blue-600 hover:bg-blue-700 text-white font-hand text-sm sm:text-base font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  Study Again
                </button>

                {missedCountInScope > 0 && (
                  <button
                    type="button"
                    onClick={() => setMissedOnly(true)}
                    className="h-9 sm:h-11 px-4 sm:px-5 sketch-pill sketch-btn bg-[#FEF08A] text-[var(--ink)] font-hand text-sm sm:text-base font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Review Missed ({missedCountInScope})
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : currentQuestion ? (
          <>
            <div className="flex items-stretch gap-1.5 sm:gap-4">
              <div className="flex-1 min-w-0">
                <QuestionCard
                  key={`${currentQuestion.id}-${currentIndex}`}
                  question={currentQuestion}
                  subjectCode={activeSubject.code}
                  deckLabel={deckLabelFor(currentQuestion.deckId)}
                  attempt={currentAttempt}
                  isRetryCard={retrySlots.has(currentIndex)}
                  currentIndex={currentIndex}
                  totalCount={queueQuestions.length}
                  onOpenNavigator={() => setIsNavigatorOpen(true)}
                  onSelectChoice={handleSelectChoice}
                  onChangeIdInput={(val) =>
                    setAttemptsBySlot((prev) => ({
                      ...prev,
                      [currentIndex]: { ...currentAttempt, idInput: val },
                    }))
                  }
                  onChangeEnumInput={(idx, val) => {
                    const nextInputs = [...currentAttempt.enumInputs];
                    nextInputs[idx] = val;
                    setAttemptsBySlot((prev) => ({
                      ...prev,
                      [currentIndex]: { ...currentAttempt, enumInputs: nextInputs },
                    }));
                  }}
                  onSubmitCheck={handleCheckTextAnswer}
                  onOverrideCorrect={handleOverrideCorrect}
                  onOpenNote={() => setIsNoteOpen(true)}
                  onAskAi={() => setIsAiOpen(true)}
                  onEditCustom={
                    currentQuestion.isCustom
                      ? () => {
                          setEditingCard(questionMap.get(currentQuestion.id) ?? currentQuestion);
                          setIsEditorOpen(true);
                        }
                      : undefined
                  }
                  onDeleteCustom={
                    currentQuestion.isCustom
                      ? () => handleDeleteCustomCard(currentQuestion.id)
                      : undefined
                  }
                />
              </div>

              <CardProgressRail
                percent={queueProgressPercent}
                current={Math.min(currentIndex + 1, queueQuestions.length)}
                total={queueQuestions.length}
                onClick={() => setIsNavigatorOpen(true)}
                onOpenConfig={() => setIsConfigOpen(true)}
                hasActiveFilters={hasActiveFilters}
              />
            </div>

            <BottomNav
              variant="desktop"
              currentIndex={currentIndex}
              totalCount={queueQuestions.length}
              canGoPrev={currentIndex > 0 || isDeckCompleted}
              canGoNext={queueQuestions.length > 0 && !isDeckCompleted}
              showCheckAction={showCheckAction}
              canSubmitCheck={canSubmitCheck}
              onPrev={goPrev}
              onNext={goNext}
              onCheck={handleCheckTextAnswer}
              onOpenNavigator={() => setIsNavigatorOpen(true)}
              onOpenAi={() => setIsAiOpen(true)}
            />
          </>
        ) : null}
          </div>
        </main>
      </div>

      <BottomNav
        variant="mobile"
        currentIndex={currentIndex}
        totalCount={queueQuestions.length}
        canGoPrev={currentIndex > 0 || isDeckCompleted}
        canGoNext={queueQuestions.length > 0 && !isDeckCompleted}
        showCheckAction={showCheckAction}
        canSubmitCheck={canSubmitCheck}
        onPrev={goPrev}
        onNext={goNext}
        onCheck={handleCheckTextAnswer}
        onOpenNavigator={() => setIsNavigatorOpen(true)}
        onOpenAi={() => setIsAiOpen(true)}
      />

      <QuestionNavigator
        isOpen={isNavigatorOpen}
        onClose={() => setIsNavigatorOpen(false)}
        questions={queueQuestions}
        currentIndex={currentIndex}
        progress={progress}
        onJumpTo={(idx) => {
          setIsDeckCompleted(false);
          setCurrentIndex(idx);
        }}
      />

      <AiTutorDrawer
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
        question={currentQuestion}
        subjectLabel={`${activeSubject.code} (${activeSubject.name})`}
        subjectDescription={activeSubject.description}
        deckLabel={currentQuestion ? deckLabelFor(currentQuestion.deckId) : activeSubject.code}
        isAnswered={currentAttempt.isChecked}
        userAnswerSummary={userAnswerSummary}
      />

      <button
        type="button"
        onClick={handleToggleSidebar}
        className={`fixed top-[max(0.75rem,env(safe-area-inset-top))] left-2.5 sm:top-auto sm:bottom-5 sm:left-5 z-30 h-9 sm:h-10 px-2.5 sm:px-3 sketch-pill sketch-btn bg-[var(--card)] hover:bg-[#FEF08A] text-[var(--ink)] items-center gap-1.5 cursor-pointer ${
          isMobileSidebarOpen ? 'hidden lg:inline-flex' : 'inline-flex'
        }`}
        aria-label="Toggle subjects sidebar"
        title="Toggle subjects & decks"
      >
        <PanelLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        <span className="font-doodle text-base sm:text-lg font-bold leading-none">
          {activeSubject.code}
        </span>
      </button>

      <CardConfigModal
        isOpen={isConfigOpen}
        onClose={() => setIsConfigOpen(false)}
        formatFilter={formatFilter}
        onSelectFormat={setFormatFilter}
        shuffle={shuffle}
        onToggleShuffle={() => setShuffle((s) => !s)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((v) => !v)}
        missedCount={missedCountInScope}
        missedOnly={missedOnly}
        onToggleMissedOnly={() => setMissedOnly((m) => !m)}
        onResetProgress={handleResetProgress}
        onOpenNewCard={() => {
          setEditingCard(null);
          setIsEditorOpen(true);
        }}
      />

      <NoteModal
        isOpen={isNoteOpen && Boolean(currentQuestion && currentAttempt.isChecked)}
        onClose={() => setIsNoteOpen(false)}
        explanation={currentQuestion?.explanation ?? ''}
        isCorrect={currentAttempt.isCorrect}
        onAskAi={() => setIsAiOpen(true)}
        onNext={goNext}
      />

      <ConfettiBurst active={isDeckCompleted} triggerKey={confettiKey} />

      <CardEditorModal
        isOpen={isEditorOpen}
        subjectId={activeSubject.id}
        decks={activeSubject.decks}
        initialCard={editingCard}
        onClose={() => setIsEditorOpen(false)}
        onSave={handleSaveCustomCard}
      />
    </div>
  );
}

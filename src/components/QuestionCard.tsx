import { useState } from 'react';
import { BookOpen, Pencil, Trash2, RotateCcw } from 'lucide-react';
import type { QuizQuestion } from '../types/quiz';
import type { EnumerationGradeResult } from '../utils/grading';
import {
  DoodleCheck,
  DoodleCross,
  DoodleLightbulb,
  DoodleSparkle,
  DoodleTape,
} from './DoodleAccents';

export interface QuestionAttemptState {
  isChecked: boolean;
  isCorrect: boolean;
  selectedChoiceIndex: number | null;
  idInput: string;
  enumInputs: string[];
  enumResult: EnumerationGradeResult | null;
}

interface QuestionCardProps {
  question: QuizQuestion;
  subjectCode?: string;
  deckLabel: string;
  attempt: QuestionAttemptState;
  isRetryCard: boolean;
  currentIndex: number;
  totalCount: number;
  onOpenNavigator: () => void;
  onSelectChoice: (index: number) => void;
  onChangeIdInput: (value: string) => void;
  onChangeEnumInput: (index: number, value: string) => void;
  onSubmitCheck: () => void;
  onOverrideCorrect: () => void;
  onOpenNote: () => void;
  onAskAi: () => void;
  onEditCustom?: () => void;
  onDeleteCustom?: () => void;
}

const TYPE_LABELS: Record<QuizQuestion['type'], string> = {
  'multiple-choice': 'Multiple Choice',
  identification: 'Identification',
  enumeration: 'Enumeration',
};

export function QuestionCard({
  question,
  subjectCode,
  deckLabel,
  attempt,
  isRetryCard,
  currentIndex,
  totalCount,
  onOpenNavigator,
  onSelectChoice,
  onChangeIdInput,
  onChangeEnumInput,
  onSubmitCheck,
  onOverrideCorrect,
  onOpenNote,
  onAskAi,
  onEditCustom,
  onDeleteCustom,
}: QuestionCardProps) {
  const [showHint, setShowHint] = useState(false);

  const canCheckId = attempt.idInput.trim().length > 0;
  const canCheckEnum = attempt.enumInputs.some((v) => v.trim().length > 0);

  return (
    <div className="relative animate-card-enter pt-1.5 sm:pt-2.5">
      {/* Stacked index card backing sheet on sm+ */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute inset-x-2 top-3 bottom-[-6px] sketch-card-alt bg-[var(--card-alt)] rotate-[0.7deg] opacity-80"
      />

      {/* Masking tape at top center */}
      <DoodleTape className="w-16 h-4 sm:w-24 sm:h-6 mx-auto -mb-2 sm:-mb-3 relative z-10" />

      <div className="relative sketch-card p-3.5 sm:p-8 space-y-3.5 sm:space-y-5">
        {/* Index-Card Top Metadata Row + Red/Pink Header Rule */}
        <div className="pb-2 sm:pb-3 border-b-2 border-rose-400/45 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap min-w-0 font-hand text-xs sm:text-sm">
            <span className="marker-highlight font-semibold text-[var(--ink)]">
              {subjectCode ? `${subjectCode} · ${deckLabel}` : deckLabel}
            </span>
            <span className="text-[var(--ink-muted)]">/</span>
            <span className="text-blue-700 font-semibold">
              {TYPE_LABELS[question.type]}
            </span>
            {isRetryCard && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 sm:px-2 sketch-pill bg-amber-100 text-amber-800 text-[11px] sm:text-xs">
                <RotateCcw className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                Retry!
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {question.isCustom && (
              <>
                {onEditCustom && (
                  <button
                    type="button"
                    onClick={onEditCustom}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--card-alt)] transition cursor-pointer"
                    aria-label="Edit custom card"
                    title="Edit card"
                  >
                    <Pencil className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </button>
                )}
                {onDeleteCustom && (
                  <button
                    type="button"
                    onClick={onDeleteCustom}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[var(--ink-muted)] hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                    aria-label="Delete custom card"
                    title="Delete card"
                  >
                    <Trash2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </button>
                )}
              </>
            )}

            <button
              type="button"
              onClick={onOpenNavigator}
              className="h-6 sm:h-7 px-2 sm:px-2.5 sketch-pill bg-[var(--paper)] text-[var(--ink-muted)] hover:text-[var(--ink)] font-mono text-[11px] sm:text-xs tabular-nums transition cursor-pointer"
              title="Jump to question"
            >
              {currentIndex + 1}/{totalCount}
            </button>
          </div>
        </div>

        {/* Handwritten Question Prompt & Sticky-Note Hint */}
        <div className="space-y-2 sm:space-y-3">
          <h2 className="font-hand text-[17px] sm:text-[26px] leading-[1.35] sm:leading-[1.3] tracking-wide text-[var(--ink)]">
            {question.prompt}
          </h2>

          {question.hint && !attempt.isChecked && (
            <div>
              {!showHint ? (
                <button
                  type="button"
                  onClick={() => setShowHint(true)}
                  className="inline-flex items-center gap-1.5 font-hand text-xs sm:text-sm text-[var(--ink-muted)] hover:text-amber-700 transition cursor-pointer"
                >
                  <DoodleLightbulb className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="underline decoration-dashed underline-offset-4">
                    Need a hint?
                  </span>
                </button>
              ) : (
                <div className="animate-fade-in -rotate-[0.4deg] bg-[#FEF9C3] border-2 border-dashed border-amber-600/60 rounded-xl px-2.5 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-sm text-amber-950">
                  <span className="font-doodle font-bold text-sm sm:text-base mr-1">Hint:</span>
                  {question.hint}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Multiple Choice */}
        {question.type === 'multiple-choice' && question.choices && (
          <div className="space-y-2 sm:space-y-2.5">
            {question.choices.map((choice, idx) => {
              const letter = String.fromCharCode(65 + idx);
              const isSelected = attempt.selectedChoiceIndex === idx;
              const isCorrectChoice = question.correctIndex === idx;

              let styleClass =
                'bg-[var(--paper)]/70 hover:bg-[#FEF08A]/45 text-[var(--ink)] sketch-btn';

              if (attempt.isChecked) {
                if (isCorrectChoice) {
                  styleClass =
                    'bg-emerald-100/90 border-emerald-700 text-emerald-950 shadow-[2px_2px_0px_#15803D]';
                } else if (isSelected && !isCorrectChoice) {
                  styleClass =
                    'bg-rose-100/90 border-rose-700 text-rose-950 shadow-[2px_2px_0px_#DC2626]';
                } else {
                  styleClass =
                    'bg-[var(--paper)]/40 text-[var(--ink-muted)] opacity-60 border-dashed';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={attempt.isChecked}
                  onClick={() => onSelectChoice(idx)}
                  className={`w-full text-left min-h-[40px] sm:min-h-[50px] px-2.5 py-2 sm:px-3.5 sm:py-3 sketch-pill transition flex items-start gap-2 sm:gap-3 ${styleClass} ${
                    !attempt.isChecked ? 'cursor-pointer' : 'cursor-default'
                  }`}
                >
                  <span
                    className={`w-6 h-6 sm:w-7 sm:h-7 sketch-pill font-hand text-xs sm:text-sm font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                      attempt.isChecked && isCorrectChoice
                        ? 'bg-emerald-600 text-white border-emerald-800'
                        : attempt.isChecked && isSelected && !isCorrectChoice
                        ? 'bg-rose-600 text-white border-rose-800'
                        : 'bg-[var(--card)] text-[var(--ink)]'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-[13px] sm:text-[15px] font-medium leading-snug flex-1 pt-0.5">
                    {choice}
                  </span>
                  {attempt.isChecked && isCorrectChoice && (
                    <DoodleCheck className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-700 shrink-0 mt-0.5" />
                  )}
                  {attempt.isChecked && isSelected && !isCorrectChoice && (
                    <DoodleCross className="w-4 h-4 sm:w-5 sm:h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Identification */}
        {question.type === 'identification' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!attempt.isChecked && canCheckId) {
                onSubmitCheck();
              }
            }}
            className="space-y-2.5 sm:space-y-3"
          >
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-2.5">
              <input
                type="text"
                value={attempt.idInput}
                onChange={(e) => onChangeIdInput(e.target.value)}
                disabled={attempt.isChecked}
                placeholder="Write your answer here..."
                autoComplete="off"
                autoCapitalize="none"
                className="flex-1 h-10 sm:h-12 px-3 sm:px-4 sketch-input text-sm sm:text-base font-medium placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:ring-2 focus:ring-blue-500/35 disabled:opacity-75 transition"
              />
              {!attempt.isChecked && (
                <button
                  type="submit"
                  disabled={!canCheckId}
                  className="h-10 sm:h-12 px-4 sm:px-6 sketch-pill sketch-btn bg-blue-600 hover:bg-blue-700 text-white font-hand text-sm sm:text-base font-bold disabled:opacity-40 disabled:pointer-events-none cursor-pointer shrink-0"
                >
                  Check
                </button>
              )}
            </div>

            {attempt.isChecked && (
              <div
                className={`animate-fade-in sketch-card-alt px-3 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm flex items-start justify-between gap-2.5 sm:gap-3 ${
                  attempt.isCorrect
                    ? 'bg-emerald-50/90 text-emerald-950'
                    : 'bg-rose-50/90 text-rose-950'
                }`}
              >
                <div className="space-y-1">
                  <div className="font-hand text-sm sm:text-base font-bold flex items-center gap-1.5">
                    {attempt.isCorrect ? (
                      <>
                        <DoodleCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700" />
                        <span>Spot on!</span>
                      </>
                    ) : (
                      <>
                        <DoodleCross className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-600" />
                        <span>Not quite</span>
                      </>
                    )}
                  </div>
                  {!attempt.isCorrect && question.answers && question.answers.length > 0 && (
                    <p className="text-xs sm:text-sm">
                      Accepted answer:{' '}
                      <span className="font-bold underline decoration-wavy decoration-rose-400">
                        {question.answers[0]}
                      </span>
                    </p>
                  )}
                </div>

                {!attempt.isCorrect && (
                  <button
                    type="button"
                    onClick={onOverrideCorrect}
                    className="shrink-0 font-hand text-xs sm:text-sm font-bold px-2.5 py-1 sm:px-3 sketch-pill bg-[var(--card)] text-[var(--ink)] hover:bg-[#FEF08A] transition cursor-pointer"
                  >
                    I was right
                  </button>
                )}
              </div>
            )}
          </form>
        )}

        {/* Enumeration */}
        {question.type === 'enumeration' && question.items && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!attempt.isChecked && canCheckEnum) {
                onSubmitCheck();
              }
            }}
            className="space-y-2.5 sm:space-y-3"
          >
            <p className="font-hand text-xs sm:text-sm text-[var(--ink-muted)]">
              Order doesn&apos;t matter — you can also paste comma-separated items into line 1.
            </p>

            <div className="space-y-2 sm:space-y-2.5">
              {attempt.enumInputs.map((val, idx) => {
                const boxStatus = attempt.enumResult?.boxMatches[idx] ?? 'empty';
                const showStatus = attempt.isChecked && boxStatus !== 'empty';

                let inputStyle = 'sketch-input focus:ring-2 focus:ring-blue-500/35';
                if (showStatus) {
                  if (boxStatus === 'matched') {
                    inputStyle =
                      'sketch-input bg-emerald-50/90 border-emerald-700';
                  } else if (boxStatus === 'partial') {
                    inputStyle =
                      'sketch-input bg-amber-50/90 border-amber-600';
                  } else {
                    inputStyle =
                      'sketch-input bg-rose-50/90 border-rose-600';
                  }
                }

                return (
                  <div key={idx} className="flex items-center gap-2 sm:gap-2.5">
                    <span className="w-5 sm:w-6 font-doodle text-base sm:text-lg font-bold tabular-nums text-[var(--ink-muted)] text-right shrink-0">
                      {idx + 1}.
                    </span>
                    <div className="relative flex-1">
                      <input
                        type="text"
                        value={val}
                        onChange={(e) => onChangeEnumInput(idx, e.target.value)}
                        disabled={attempt.isChecked}
                        placeholder={`Item ${idx + 1}`}
                        autoComplete="off"
                        className={`w-full h-9 sm:h-11 px-2.5 sm:px-3.5 pr-8 sm:pr-9 text-sm sm:text-base font-medium focus:outline-none transition ${inputStyle}`}
                      />
                      {showStatus && (
                        <span className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2">
                          {boxStatus === 'matched' ? (
                            <DoodleCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700" />
                          ) : boxStatus === 'partial' ? (
                            <DoodleCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-700" />
                          ) : (
                            <DoodleCross className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-600" />
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {!attempt.isChecked && (
              <div className="pt-1 flex justify-end">
                <button
                  type="submit"
                  disabled={!canCheckEnum}
                  className="w-full sm:w-auto h-9.5 sm:h-11 px-4 sm:px-6 sketch-pill sketch-btn bg-blue-600 hover:bg-blue-700 text-white font-hand text-sm sm:text-base font-bold disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                >
                  Check Answers
                </button>
              </div>
            )}

            {attempt.isChecked && attempt.enumResult && (
              <div
                className={`animate-fade-in sketch-card-alt px-3 py-2.5 sm:px-4 sm:py-3.5 text-xs sm:text-sm space-y-2 sm:space-y-2.5 ${
                  attempt.isCorrect
                    ? 'bg-emerald-50/90 text-emerald-950'
                    : 'bg-rose-50/90 text-rose-950'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-hand text-sm sm:text-base font-bold">
                    {attempt.isCorrect
                      ? `Nice! Matched ${attempt.enumResult.matchedCount} of ${attempt.enumResult.requiredCount}`
                      : `Matched ${attempt.enumResult.matchedCount} of ${attempt.enumResult.requiredCount} required`}
                  </span>
                  {!attempt.isCorrect && (
                    <button
                      type="button"
                      onClick={onOverrideCorrect}
                      className="shrink-0 font-hand text-xs sm:text-sm font-bold px-2.5 py-1 sm:px-3 sketch-pill bg-[var(--card)] text-[var(--ink)] hover:bg-[#FEF08A] transition cursor-pointer"
                    >
                      I was right
                    </button>
                  )}
                </div>

                {attempt.enumResult.missedItemIndices.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="font-hand text-[11px] sm:text-xs opacity-85">
                      {attempt.isCorrect ? 'Other accepted items:' : 'Missed / remaining accepted items:'}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {attempt.enumResult.missedItemIndices.map((idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 sm:px-2.5 sketch-pill bg-[var(--card)] text-[11px] sm:text-xs font-semibold text-[var(--ink)]"
                        >
                          {question.items![idx].label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </form>
        )}

        {/* Compact Note & AI Actions after checking */}
        {attempt.isChecked && (
          <div className="animate-fade-in pt-1 flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={onOpenNote}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sketch-pill sketch-btn bg-[var(--paper)] hover:bg-[#FEF08A] text-[var(--ink)] font-hand text-xs sm:text-sm font-bold cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-700" />
              <span>View Note</span>
            </button>

            <button
              type="button"
              onClick={onAskAi}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sketch-pill sketch-btn bg-[#FEF08A] text-[var(--ink)] font-hand text-xs sm:text-sm font-bold cursor-pointer"
            >
              <DoodleSparkle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Ask AI Tutor</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

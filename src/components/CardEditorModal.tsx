import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import type { DeckId, DeckMeta, QuestionType, QuizQuestion } from '../types/quiz';

interface CardEditorModalProps {
  isOpen: boolean;
  subjectId: string;
  decks: DeckMeta[];
  initialCard: QuizQuestion | null;
  onClose: () => void;
  onSave: (card: QuizQuestion) => void;
}

export function CardEditorModal({
  isOpen,
  subjectId,
  decks,
  initialCard,
  onClose,
  onSave,
}: CardEditorModalProps) {
  const deckOptions = useMemo(() => {
    const filtered = decks.filter((d) => d.id !== 'all');
    const custom = filtered.filter((d) => d.id === 'custom');
    const others = filtered.filter((d) => d.id !== 'custom');
    return [...custom, ...others];
  }, [decks]);

  const defaultDeckId: DeckId = deckOptions[0]?.id ?? 'custom';

  const [deckId, setDeckId] = useState<DeckId>(defaultDeckId);
  const [type, setType] = useState<QuestionType>('multiple-choice');
  const [prompt, setPrompt] = useState('');
  const [hint, setHint] = useState('');
  const [explanation, setExplanation] = useState('');
  const [choices, setChoices] = useState<string[]>(['', '', '', '']);
  const [correctIndex, setCorrectIndex] = useState(0);
  const [idAnswersText, setIdAnswersText] = useState('');
  const [enumItemsText, setEnumItemsText] = useState('');
  const [requiredCount, setRequiredCount] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (initialCard) {
      setDeckId(initialCard.deckId);
      setType(initialCard.type);
      setPrompt(initialCard.prompt);
      setHint(initialCard.hint ?? '');
      setExplanation(initialCard.explanation);
      setChoices(
        initialCard.choices && initialCard.choices.length === 4
          ? initialCard.choices
          : ['', '', '', '']
      );
      setCorrectIndex(initialCard.correctIndex ?? 0);
      setIdAnswersText((initialCard.answers ?? []).join(', '));
      setEnumItemsText((initialCard.items ?? []).map((i) => i.label).join('\n'));
      setRequiredCount(initialCard.requiredCount ? String(initialCard.requiredCount) : '');
    } else {
      setDeckId(defaultDeckId);
      setType('multiple-choice');
      setPrompt('');
      setHint('');
      setExplanation('');
      setChoices(['', '', '', '']);
      setCorrectIndex(0);
      setIdAnswersText('');
      setEnumItemsText('');
      setRequiredCount('');
    }
    setFormError(null);
  }, [isOpen, initialCard, defaultDeckId]);

  if (!isOpen) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanPrompt = prompt.trim();
    if (!cleanPrompt) {
      setFormError('Question prompt is required.');
      return;
    }

    const base: QuizQuestion = {
      id: initialCard?.id ?? `custom-${Date.now()}`,
      subjectId: initialCard?.subjectId ?? subjectId,
      deckId,
      type,
      prompt: cleanPrompt,
      hint: hint.trim() || undefined,
      explanation: explanation.trim() || 'Custom study card.',
      isCustom: true,
    };

    if (type === 'multiple-choice') {
      const cleanChoices = choices.map((c) => c.trim());
      if (cleanChoices.some((c) => !c)) {
        setFormError('All 4 multiple choice options are required.');
        return;
      }
      base.choices = cleanChoices;
      base.correctIndex = correctIndex;
    } else if (type === 'identification') {
      const answers = idAnswersText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      if (answers.length === 0) {
        setFormError('Enter at least one accepted answer.');
        return;
      }
      base.answers = answers;
    } else {
      const items = enumItemsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
        .map((label) => ({ label }));
      if (items.length < 2) {
        setFormError('Enter at least 2 items (one per line) for enumeration.');
        return;
      }
      const parsedReq = parseInt(requiredCount, 10);
      base.items = items;
      base.requiredCount =
        !Number.isNaN(parsedReq) && parsedReq > 0 && parsedReq <= items.length
          ? parsedReq
          : items.length;
    }

    onSave(base);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg sketch-card max-h-[86dvh] sm:max-h-[88dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 sm:px-5 sm:py-4 border-b-2 border-dashed border-[var(--border-ink)]/25 flex items-center justify-between">
          <h3 className="font-hand text-lg sm:text-xl font-bold text-[var(--ink)]">
            {initialCard ? 'Edit Index Card' : 'New Index Card'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 sm:w-8 sm:h-8 sketch-pill flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--card-alt)] cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-3.5 sm:p-5 space-y-3 sm:space-y-4 overflow-y-auto">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <label className="space-y-1 font-hand text-xs sm:text-sm font-semibold text-[var(--ink)]">
              <span>Topic / Deck</span>
              <select
                value={deckId}
                onChange={(e) => setDeckId(e.target.value as DeckId)}
                className="w-full h-9 sm:h-10 px-2.5 sm:px-3 sketch-input text-xs sm:text-sm font-sans"
              >
                {deckOptions.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1 font-hand text-xs sm:text-sm font-semibold text-[var(--ink)]">
              <span>Answer Format</span>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as QuestionType)}
                className="w-full h-9 sm:h-10 px-2.5 sm:px-3 sketch-input text-xs sm:text-sm font-sans"
              >
                <option value="multiple-choice">Multiple Choice</option>
                <option value="identification">Identification</option>
                <option value="enumeration">Enumeration</option>
              </select>
            </label>
          </div>

          <label className="block space-y-1 font-hand text-xs sm:text-sm font-semibold text-[var(--ink)]">
            <span>Question Prompt</span>
            <textarea
              rows={2}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Write your question..."
              className="w-full p-2.5 sm:p-3 sketch-input text-sm sm:text-base font-sans"
            />
          </label>

          {type === 'multiple-choice' && (
            <div className="space-y-1.5 sm:space-y-2">
              <span className="block font-hand text-xs sm:text-sm font-semibold text-[var(--ink)]">
                Choices (mark the correct one)
              </span>
              {choices.map((choice, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="correctChoice"
                    checked={correctIndex === idx}
                    onChange={() => setCorrectIndex(idx)}
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 accent-blue-600 cursor-pointer"
                    aria-label={`Mark choice ${idx + 1} as correct`}
                  />
                  <input
                    type="text"
                    value={choice}
                    onChange={(e) => {
                      const next = [...choices];
                      next[idx] = e.target.value;
                      setChoices(next);
                    }}
                    placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                    className="flex-1 h-9 sm:h-10 px-2.5 sm:px-3 sketch-input text-sm sm:text-base font-sans"
                  />
                </div>
              ))}
            </div>
          )}

          {type === 'identification' && (
            <label className="block space-y-1 font-hand text-xs sm:text-sm font-semibold text-[var(--ink)]">
              <span>Accepted Answers (comma-separated for aliases)</span>
              <input
                type="text"
                value={idAnswersText}
                onChange={(e) => setIdAnswersText(e.target.value)}
                placeholder="e.g. Harvard, Harvard Architecture"
                className="w-full h-9 sm:h-11 px-2.5 sm:px-3 sketch-input text-sm sm:text-base font-sans"
              />
            </label>
          )}

          {type === 'enumeration' && (
            <div className="space-y-2.5 sm:space-y-3">
              <label className="block space-y-1 font-hand text-xs sm:text-sm font-semibold text-[var(--ink)]">
                <span>Items (one per line)</span>
                <textarea
                  rows={4}
                  value={enumItemsText}
                  onChange={(e) => setEnumItemsText(e.target.value)}
                  placeholder={'Sensing\nMovement\nEnergy\nIntelligence'}
                  className="w-full p-2.5 sm:p-3 sketch-input text-sm sm:text-base font-sans"
                />
              </label>

              <label className="block space-y-1 font-hand text-xs sm:text-sm font-semibold text-[var(--ink)]">
                <span>Required Count (optional, defaults to all items)</span>
                <input
                  type="number"
                  min={1}
                  value={requiredCount}
                  onChange={(e) => setRequiredCount(e.target.value)}
                  placeholder="Leave blank for all"
                  className="w-full h-9 sm:h-10 px-2.5 sm:px-3 sketch-input text-sm sm:text-base font-sans"
                />
              </label>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
            <label className="block space-y-1 font-hand text-xs sm:text-sm font-semibold text-[var(--ink)]">
              <span>Hint (optional)</span>
              <input
                type="text"
                value={hint}
                onChange={(e) => setHint(e.target.value)}
                placeholder="Quick clue..."
                className="w-full h-9 sm:h-10 px-2.5 sm:px-3 sketch-input text-sm sm:text-base font-sans"
              />
            </label>

            <label className="block space-y-1 font-hand text-xs sm:text-sm font-semibold text-[var(--ink)]">
              <span>Note / Explanation (optional)</span>
              <input
                type="text"
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                placeholder="Why this is the answer..."
                className="w-full h-9 sm:h-10 px-2.5 sm:px-3 sketch-input text-sm sm:text-base font-sans"
              />
            </label>
          </div>

          {formError && (
            <p className="font-hand text-xs sm:text-sm text-rose-600 font-bold">
              {formError}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-1.5 sm:pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 sm:h-10 px-3.5 sm:px-4 sketch-pill font-hand text-sm sm:text-base text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 sm:h-10 px-4 sm:px-5 sketch-pill sketch-btn bg-blue-600 hover:bg-blue-700 text-white font-hand text-sm sm:text-base font-bold cursor-pointer"
            >
              Save Card
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

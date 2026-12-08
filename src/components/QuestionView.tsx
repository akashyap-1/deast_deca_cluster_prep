import type { Letter, Question } from '../lib/types';
import { LETTERS } from '../lib/types';
import { examLabel } from '../data/bank';
import { Stem } from './Stem';
import { cx } from './ui';

interface Props {
  question: Question;
  selected: Letter | null;
  /** When true, show which option is correct (practice feedback / review). */
  revealed: boolean;
  onSelect?: (l: Letter) => void;
  /** Options the user has crossed out as wrong. */
  eliminated?: readonly Letter[];
  /** When given (and not revealed), each option gets a cross-out toggle. */
  onEliminate?: (l: Letter) => void;
  header?: React.ReactNode;
}

export function QuestionView({ question, selected, revealed, onSelect, eliminated = [], onEliminate, header }: Props) {
  const canEliminate = !!onEliminate && !revealed;
  return (
    <div>
      {header}
      <Stem text={question.question} />
      <div className="mt-5 grid gap-2.5" role="radiogroup" aria-label="Answer choices">
        {LETTERS.map((L, i) => {
          const isSel = selected === L;
          const isCorrect = question.correct === L;
          const isOut = !revealed && !isSel && eliminated.includes(L);
          let tone = 'border-slate-200 bg-white hover:border-brand-400 hover:bg-brand-50/40 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-brand-500 dark:hover:bg-slate-800';
          if (revealed && isCorrect)
            tone = 'border-emerald-500 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/50';
          else if (revealed && isSel)
            tone = 'border-rose-500 bg-rose-50 dark:border-rose-500 dark:bg-rose-950/50';
          else if (isSel) tone = 'border-brand-500 bg-brand-50 ring-1 ring-brand-500 dark:bg-slate-800';
          else if (revealed) tone = 'border-slate-200 bg-white opacity-70 dark:border-slate-800 dark:bg-slate-900';
          else if (isOut)
            tone = 'border-slate-200 bg-slate-50 opacity-55 hover:opacity-80 dark:border-slate-800 dark:bg-slate-900/60';
          return (
            <div key={L} className="flex items-stretch gap-1.5">
            <button
              type="button"
              role="radio"
              aria-checked={isSel}
              disabled={!onSelect}
              onClick={() => onSelect?.(L)}
              onContextMenu={
                canEliminate
                  ? (e) => {
                      e.preventDefault();
                      onEliminate(L);
                    }
                  : undefined
              }
              className={cx(
                'flex w-full items-start gap-3 rounded-xl border-2 px-3 py-3 text-left transition disabled:cursor-default sm:px-4',
                tone,
              )}
            >
              <span
                className={cx(
                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold',
                  revealed && isCorrect
                    ? 'bg-emerald-600 text-white'
                    : revealed && isSel
                      ? 'bg-rose-600 text-white'
                      : isSel
                        ? 'bg-brand-600 text-white'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
                )}
              >
                {L}
              </span>
              <span className={cx('pt-0.5 leading-snug', isOut && 'text-slate-500 line-through decoration-2 dark:text-slate-500')}>
                {question.options[L]}
              </span>
              <span className="ml-auto hidden pt-1 text-xs text-slate-400 sm:block" aria-hidden="true">
                {i + 1}
              </span>
            </button>
            {canEliminate && (
              <button
                type="button"
                onClick={() => onEliminate(L)}
                aria-pressed={isOut}
                aria-label={isOut ? `Restore option ${L}` : `Cross out option ${L}`}
                title={isOut ? `Restore ${L} (Shift+${L})` : `Cross out ${L} (Shift+${L})`}
                className={cx(
                  'grid w-10 shrink-0 place-items-center rounded-xl border-2 transition sm:w-9',
                  isOut
                    ? 'border-slate-300 bg-slate-200 text-slate-700 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200'
                    : 'border-transparent text-slate-400 hover:border-slate-200 hover:bg-slate-100 hover:text-slate-600 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-300',
                )}
              >
                {isOut ? (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                    <path d="M5 5l14 14M4 12h16" />
                  </svg>
                )}
              </button>
            )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Feedback({ question, selected }: { question: Question; selected: Letter | null }) {
  const right = selected === question.correct;
  return (
    <div
      className={cx(
        'mt-5 rounded-xl border p-4 sm:p-5',
        right
          ? 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-950/30'
          : 'border-rose-200 bg-rose-50/60 dark:border-rose-900 dark:bg-rose-950/30',
      )}
      aria-live="polite"
    >
      <div className={cx('font-bold', right ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400')}>
        {selected == null ? 'Not answered.' : right ? 'Correct!' : `Not quite. You chose ${selected}.`}{' '}
        <span className="font-semibold text-slate-700 dark:text-slate-200">
          Answer: {question.correct}. {question.options[question.correct]}
        </span>
      </div>
      <p className="mt-2 leading-relaxed text-slate-700 dark:text-slate-300">{question.explanation}</p>
      <PiLine question={question} />
    </div>
  );
}

export function PiLine({ question }: { question: Question }) {
  return (
    <div className="mt-3 space-y-1 border-t border-slate-200/70 pt-3 text-sm text-slate-600 dark:border-slate-700/70 dark:text-slate-400">
      <div>
        <span className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-xs font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
          {question.piCode}
        </span>{' '}
        {question.piDescription || <em>No description printed for this PI</em>}
        {question.piDescriptionFrom && (
          <span className="text-xs text-slate-400"> (description from {examLabel(question.piDescriptionFrom)})</span>
        )}
      </div>
      <div>
        {question.instructionalArea} · {question.appearances.map((a) => `${examLabel(a.exam)} #${a.number}`).join(', ')}
      </div>
      {question.reference && <div className="text-xs break-words text-slate-400">Source: {question.reference}</div>}
    </div>
  );
}

import { useLayoutEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckMark, ChevronDown, ChevronUp, CrossMark } from '../components/ui';
import { TASK_BY_ID, TASK_TYPE_LABEL } from '../data/tasks';
import { topicTitle } from '../data/topics';
import { isAutoTask, shuffleOrder } from '../lib/round';
import type { AutoTask, RoundRecord, Selfcheck, Task, TaskAnswer } from '../types';

interface RoundScreenProps {
  round: RoundRecord;
  onAnswer: (taskId: string, answer: TaskAnswer) => void;
  onReveal: (taskId: string, draft?: string) => void;
  onRate: (taskId: string, selfcheck: Selfcheck) => void;
  onFinished: (roundId: string) => void;
}

export function RoundScreen({ round, onAnswer, onReveal, onRate, onFinished }: RoundScreenProps) {
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [round.id, round.index]);

  const task = TASK_BY_ID[round.taskIds[round.index]];
  if (!task) return null;

  const total = round.taskIds.length;
  const isLast = round.index === total - 1;

  return (
    <div className="round-screen">
      <div className="round-meta">
        <div
          className="round-progress"
          role="progressbar"
          aria-label={`Karte ${round.index + 1} von ${total}`}
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={round.index + 1}
        >
          {round.taskIds.map((id, index) => (
            <span key={id} className={`round-seg${index <= round.index ? ' is-on' : ''}`} />
          ))}
        </div>
        <span className="round-count" aria-hidden="true">
          {round.index + 1} / {total}
        </span>
      </div>

      <TaskCard
        key={task.id}
        task={task}
        savedAnswer={round.answers[task.id]}
        correct={round.correctness[task.id]}
        revealed={Boolean(round.revealed[task.id])}
        onAnswer={onAnswer}
        onReveal={onReveal}
        onRate={(taskId, selfcheck) => {
          onRate(taskId, selfcheck);
          if (isLast) onFinished(round.id);
        }}
      />
    </div>
  );
}

interface OptionListProps {
  options: string[];
  selected: number | null;
  correctIndex: number;
  answered: boolean;
  marker?: 'letter' | 'number';
  onSelect: (index: number) => void;
}

function OptionList({
  options,
  selected,
  correctIndex,
  answered,
  marker = 'letter',
  onSelect,
}: OptionListProps) {
  return (
    <div className="options" role="group" aria-label="Antwortoptionen">
      {options.map((option, index) => {
        const chosen = selected === index;
        const isCorrect = index === correctIndex;
        const state = !answered ? 'idle' : isCorrect ? 'correct' : chosen ? 'wrong' : 'muted';
        const stateLabel = !answered
          ? ''
          : isCorrect
            ? ', richtig'
            : chosen
              ? ', deine Wahl'
              : '';
        return (
          <button
            key={option}
            type="button"
            className={`option option-${state}`}
            disabled={answered}
            onClick={() => onSelect(index)}
            data-option={index}
            aria-label={`${marker === 'letter' ? String.fromCharCode(65 + index) : index + 1}: ${option}${stateLabel}`}
          >
            <span className="option-marker" aria-hidden="true">
              {marker === 'letter' ? String.fromCharCode(65 + index) : index + 1}
            </span>
            <span className="option-text">{option}</span>
            {answered && isCorrect && <span className="option-tag">Richtig</span>}
            {answered && chosen && !isCorrect && <span className="option-tag">Gewählt</span>}
          </button>
        );
      })}
    </div>
  );
}

interface TaskCardProps {
  task: Task;
  savedAnswer?: TaskAnswer;
  correct?: boolean;
  revealed: boolean;
  onAnswer: (taskId: string, answer: TaskAnswer) => void;
  onReveal: (taskId: string, draft?: string) => void;
  onRate: (taskId: string, selfcheck: Selfcheck) => void;
}

function TaskCard({
  task,
  savedAnswer,
  correct,
  revealed,
  onAnswer,
  onReveal,
  onRate,
}: TaskCardProps) {
  const auto = isAutoTask(task);
  const answered = auto && savedAnswer !== undefined && correct !== undefined;
  const good = correct === true;
  const showFeedback = auto ? answered : revealed;
  const feedbackTone = auto ? (good ? 'good' : 'bad') : 'neutral';

  return (
    <article
      className="round-card"
      data-testid="round-card"
      data-task-type={task.type}
      data-task-id={task.id}
    >
      <div className="card-top">
        <span className="type-tag">{TASK_TYPE_LABEL[task.type]}</span>
        <span className="topic-tag">{topicTitle(task.topic)}</span>
      </div>

      <p className="card-context">{task.context}</p>
      <h1 className="card-question">{task.prompt}</h1>

      {auto && (
        <TaskInteraction
          task={task}
          answered={answered}
          savedAnswer={savedAnswer}
          onSelect={(answer) => onAnswer(task.id, answer)}
        />
      )}

      {!auto && !revealed && (
        <MiniCaseForm
          key={task.id}
          prompt={task.prompt}
          onSubmit={(draft) => onReveal(task.id, draft)}
        />
      )}

      {showFeedback && (
        <div className={`feedback feedback-${feedbackTone}`} role="status">
          <p className="feedback-text">
            {auto ? `${good ? 'Richtig' : 'Nicht ganz'}: ${task.explanation}` : task.explanation}
          </p>
        </div>
      )}

      {auto && answered && !revealed && (
        <button
          type="button"
          className="btn btn-primary btn-block"
          onClick={() => onReveal(task.id)}
        >
          Antwort zeigen
          <ArrowRight />
        </button>
      )}

      {revealed && (
        <>
          <section className="answer-box" aria-label="Antwort">
            <p className="mini-label">Antwort</p>
            <ul className="answer-points">
              {task.answerPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>

          <div className="selfcheck" role="group" aria-label="Selbstcheck">
            <button
              type="button"
              className="check-btn check-known"
              onClick={() => onRate(task.id, 'known')}
            >
              <CheckMark size={24} />
              <span>Gewusst</span>
            </button>
            <button
              type="button"
              className="check-btn check-unknown"
              onClick={() => onRate(task.id, 'unknown')}
            >
              <CrossMark size={22} />
              <span>Nicht gewusst</span>
            </button>
          </div>
        </>
      )}
    </article>
  );
}

function TaskInteraction({
  task,
  answered,
  savedAnswer,
  onSelect,
}: {
  task: AutoTask;
  answered: boolean;
  savedAnswer?: TaskAnswer;
  onSelect: (answer: TaskAnswer) => void;
}) {
  const selected = savedAnswer?.kind === 'index' ? savedAnswer.value : null;

  if (task.type === 'choice' || task.type === 'what_missing') {
    return (
      <OptionList
        options={task.options}
        selected={selected}
        correctIndex={task.correct}
        answered={answered}
        onSelect={(index) => onSelect({ kind: 'index', value: index })}
      />
    );
  }

  if (task.type === 'find_error') {
    return (
      <OptionList
        options={task.steps}
        selected={selected}
        correctIndex={task.wrongIndex}
        answered={answered}
        marker="number"
        onSelect={(index) => onSelect({ kind: 'index', value: index })}
      />
    );
  }

  if (task.type === 'cloze') {
    return (
      <ClozeInteraction
        task={task}
        selected={selected}
        answered={answered}
        onSelect={(index) => onSelect({ kind: 'index', value: index })}
      />
    );
  }

  return (
    <OrderInteraction
      task={task}
      roundId={task.id}
      savedAnswer={savedAnswer}
      answered={answered}
      onSelect={onSelect}
    />
  );
}

function ClozeInteraction({
  task,
  selected,
  answered,
  onSelect,
}: {
  task: Extract<AutoTask, { type: 'cloze' }>;
  selected: number | null;
  answered: boolean;
  onSelect: (index: number) => void;
}) {
  const blankState = !answered
    ? ''
    : selected === task.correct
      ? ' is-correct'
      : ' is-wrong';
  return (
    <div className="cloze">
      <p className="cloze-sentence">
        {task.before}
        <span className={`cloze-blank${blankState}`} aria-hidden="true">
          {selected === null ? '…' : task.options[selected]}
        </span>
        {task.after}
      </p>
      <OptionList
        options={task.options}
        selected={selected}
        correctIndex={task.correct}
        answered={answered}
        onSelect={onSelect}
      />
    </div>
  );
}

function OrderInteraction({
  task,
  roundId,
  savedAnswer,
  answered,
  onSelect,
}: {
  task: Extract<AutoTask, { type: 'order' }>;
  roundId: string;
  savedAnswer?: TaskAnswer;
  answered: boolean;
  onSelect: (answer: TaskAnswer) => void;
}) {
  const [order, setOrder] = useState<number[]>(() =>
    savedAnswer?.kind === 'order'
      ? savedAnswer.value
      : shuffleOrder(task.items.length, `${roundId}:${task.id}`),
  );

  function move(position: number, delta: number) {
    const target = position + delta;
    if (target < 0 || target >= order.length) return;
    const next = [...order];
    [next[position], next[target]] = [next[target], next[position]];
    setOrder(next);
  }

  return (
    <div className="order">
      <ol className="order-list" aria-label="Reihenfolge">
        {order.map((itemIndex, position) => {
          const itemCorrect = order[position] === position;
          const stateClass = !answered ? '' : itemCorrect ? ' is-correct' : ' is-wrong';
          return (
            <li key={task.items[itemIndex]} className={`order-item${stateClass}`}>
              <span className="order-pos" aria-hidden="true">
                {position + 1}
              </span>
              <span className="order-text">{task.items[itemIndex]}</span>
              {answered ? (
                <span className="order-mark">
                  {itemCorrect ? <CheckMark size={20} /> : <CrossMark size={18} />}
                  <span className="visually-hidden">{itemCorrect ? 'richtig' : 'falsch'}</span>
                </span>
              ) : (
                <span className="order-controls">
                  <button
                    type="button"
                    className="order-btn"
                    aria-label={`${task.items[itemIndex]} nach oben`}
                    disabled={position === 0}
                    onClick={() => move(position, -1)}
                  >
                    <ChevronUp />
                  </button>
                  <button
                    type="button"
                    className="order-btn"
                    aria-label={`${task.items[itemIndex]} nach unten`}
                    disabled={position === order.length - 1}
                    onClick={() => move(position, 1)}
                  >
                    <ChevronDown />
                  </button>
                </span>
              )}
            </li>
          );
        })}
      </ol>
      {!answered && (
        <button
          type="button"
          className="btn btn-primary btn-block"
          onClick={() => onSelect({ kind: 'order', value: order })}
        >
          Prüfen
          <ArrowRight />
        </button>
      )}
    </div>
  );
}

function MiniCaseForm({ prompt, onSubmit }: { prompt: string; onSubmit: (draft: string) => void }) {
  const [draft, setDraft] = useState('');
  const inputId = 'mini-case-answer';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (draft.trim()) onSubmit(draft);
  }

  return (
    <form className="answer-form" onSubmit={handleSubmit}>
      <label className="field-label" htmlFor={inputId}>
        Deine Antwort
      </label>
      <textarea
        id={inputId}
        className="textarea"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="Zwei bis drei Stichpunkte reichen."
        aria-label={`Deine Antwort auf: ${prompt}`}
        rows={2}
        maxLength={500}
        autoComplete="off"
        autoCapitalize="sentences"
      />
      <button type="submit" className="btn btn-primary btn-block" disabled={!draft.trim()}>
        Antwort zeigen
        <ArrowRight />
      </button>
    </form>
  );
}

import { useEffect, useState } from 'react';
import { TOPIC_IDS, topicTitle } from '../data/topics';
import { addDays } from '../lib/dates';
import { mepHint, parseWrittenPoints, requiredOralPoints } from '../lib/mep';
import { buildPlan, STATUS_LABEL } from '../lib/plan';
import { nextStepSentence } from '../lib/round';
import { latestCompletedRound } from '../lib/session';
import type { AppState, RoundRecord, TopicId, TopicStatus } from '../types';

interface StatusBarsProps {
  results: { topic: TopicId; color: TopicStatus }[];
  testPrefix: string;
}

function StatusBars({ results, testPrefix }: StatusBarsProps) {
  return (
    <ul className="status-list" aria-label="Themen der Runde">
      {results.map((result) => (
        <li
          key={result.topic}
          className="status-row"
          data-testid={`${testPrefix}-${result.topic}`}
          data-status={result.color}
        >
          <div className="status-head">
            <span className="status-name">{topicTitle(result.topic)}</span>
            <span className={`status-word word-${result.color}`}>{STATUS_LABEL[result.color]}</span>
          </div>
          <div className="status-track" aria-hidden="true">
            <span className={`status-fill fill-${result.color}`} />
          </div>
        </li>
      ))}
    </ul>
  );
}

interface RoundResultScreenProps {
  round: RoundRecord;
  nextStep: string;
  onDone: () => void;
  onOpenPlan: () => void;
}

/** Shown directly after a round: one bar per topic and one next-step sentence. */
export function RoundResultScreen({ round, nextStep, onDone, onOpenPlan }: RoundResultScreenProps) {
  return (
    <div className="screen result-screen" data-testid="round-analysis">
      <header className="page-head result-head">
        <p className="eyebrow">8 Karten geschafft</p>
        <h1 className="page-title page-title-mid">Runde fertig</h1>
        <p className="next-step" data-testid="next-step">
          {nextStep}
        </p>
      </header>

      <StatusBars results={round.analysis ?? []} testPrefix="analysis" />

      <div className="button-stack">
        <button type="button" className="btn btn-primary btn-block" onClick={onDone}>
          Fertig
        </button>
        <button type="button" className="btn btn-ghost btn-block" onClick={onOpenPlan}>
          Plan ansehen
        </button>
      </div>
    </div>
  );
}

interface AnalysisScreenProps {
  state: AppState;
  today: string;
  onMepChange: (points: number) => void;
  onRequestReset: () => void;
}

/** Analysis tab: all topics as green/yellow/red bars, next step, MEP calculator, reset. */
export function AnalysisScreen({ state, today, onMepChange, onRequestReset }: AnalysisScreenProps) {
  const latest = latestCompletedRound(state);
  const tomorrowPlan = buildPlan(addDays(today, 1), state.topicStates);
  const sentence =
    latest?.analysis && latest.analysis.length > 0
      ? nextStepSentence(latest.analysis, tomorrowPlan[0])
      : `Starte heute: ${topicTitle(buildPlan(today, state.topicStates)[0]?.focus[0] ?? 'lastenheft')}.`;

  const bars = TOPIC_IDS.map((topic) => ({
    topic,
    color: state.topicStates[topic]?.status ?? 'new',
  }));

  const [writtenInput, setWrittenInput] = useState(String(state.mepWritten));
  const parsed = parseWrittenPoints(writtenInput);
  const needed = parsed === null ? null : requiredOralPoints(parsed);
  const showError = writtenInput.trim() !== '' && parsed === null;

  useEffect(() => {
    setWrittenInput((current) =>
      parseWrittenPoints(current) === state.mepWritten ? current : String(state.mepWritten),
    );
  }, [state.mepWritten]);

  function handleWrittenChange(value: string) {
    setWrittenInput(value);
    const next = parseWrittenPoints(value);
    if (next !== null) onMepChange(next);
  }

  function handleWrittenBlur() {
    if (parseWrittenPoints(writtenInput) === null) {
      setWrittenInput(String(state.mepWritten));
    }
  }

  return (
    <div className="screen">
      <header className="page-head">
        <p className="eyebrow">Farben nach Thema</p>
        <h1 className="page-title">Analyse</h1>
        <p className="next-step" data-testid="analysis-next">
          {sentence}
        </p>
      </header>

      <StatusBars results={bars} testPrefix="topic" />

      <details className="fold">
        <summary>MEP-Rechner</summary>
        <div className="fold-body">
          <div className="field-group">
            <label className="field-label" htmlFor="mep-written">
              Schriftliche Punkte
            </label>
            <input
              id="mep-written"
              className="input"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={3}
              value={writtenInput}
              onChange={(event) => handleWrittenChange(event.target.value)}
              onBlur={handleWrittenBlur}
              aria-invalid={showError}
              aria-describedby={showError ? 'mep-error mep-hint' : 'mep-hint'}
              autoComplete="off"
            />
            <p className="field-note" id="mep-hint">
              150 − 2 × schriftlich. Startwert 43.
            </p>
            {showError && (
              <p className="field-error" id="mep-error" role="alert">
                Bitte eine ganze Zahl von 0 bis 100 eingeben.
              </p>
            )}
          </div>
          <div className="mep-result" aria-live="polite">
            <strong className="mep-number" data-testid="mep-result">
              {needed ?? '–'}
            </strong>
            <p className="mep-copy">
              {needed === null ? 'Schriftliche Punkte eingeben.' : mepHint(needed)}
            </p>
          </div>
        </div>
      </details>

      <button type="button" className="btn btn-danger btn-block reset-button" onClick={onRequestReset}>
        Alles zurücksetzen
      </button>
    </div>
  );
}

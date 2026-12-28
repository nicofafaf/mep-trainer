import { useLayoutEffect, useState, type FormEvent } from 'react';
import { AreaTag, ArrowRight, CheckMark } from '../components/ui';
import { APPLICATION_BY_ID } from '../data/applications';
import { CARD_BY_ID } from '../data/cards';
import { MNEMONIC_BY_ID } from '../data/mnemonics';
import { TERM_BY_ID } from '../data/terms';
import { formatDateLong } from '../lib/dates';
import { ratingHint } from '../lib/schedule';
import { currentStep, ratingCounts, stepNumber, type Step } from '../lib/session';
import type {
  AppState,
  Application,
  Box,
  DayLog,
  Mnemonic,
  Rating,
  RecallCard,
  SelfRating,
  Term,
} from '../types';

interface TodayScreenProps {
  state: AppState;
  today: string;
  onMarkTermSeen: () => void;
  onRevealRecall: (cardId: string, draft: string) => void;
  onRateRecall: (cardId: string, rating: Rating) => void;
  onRevealApplication: (draft: string) => void;
  onRateApplication: (rating: SelfRating) => void;
  onContinueToMnemonic: () => void;
  onRevealMnemonic: (draft: string) => void;
  onCompleteDay: () => void;
  onOpenTab: (tab: 'karten' | 'fortschritt') => void;
}

const STEP_LABELS = ['Begriff', 'Abruf', 'Anwendung', 'Merksatz'];

export function TodayScreen({
  state,
  today,
  onMarkTermSeen,
  onRevealRecall,
  onRateRecall,
  onRevealApplication,
  onRateApplication,
  onContinueToMnemonic,
  onRevealMnemonic,
  onCompleteDay,
  onOpenTab,
}: TodayScreenProps) {
  const log = state.logs[today];
  const step: Step = log ? currentStep(log) : { kind: 'term' };
  const stepKey = step.kind === 'recall' ? `recall-${step.cardId}` : step.kind;

  // Jeder neue Schritt beginnt oben. Der Sprung ist bewusst sofort und nicht animiert.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [stepKey, today]);

  if (!log) return null;

  const activeNumber = stepNumber(step);
  const dateLabel = formatDateLong(today);

  return (
    <div className="screen">
      <header className="page-head">
        <p className="eyebrow">{dateLabel}</p>
        <h1 className="page-title">Tagesrunde</h1>
        <p className="lede">Erst selbst abrufen, dann die Musterantwort öffnen.</p>

        <div
          className="stepper"
          role="group"
          aria-label={
            step.kind === 'done' ? 'Alle Schritte erledigt' : `Schritt ${activeNumber} von 4`
          }
        >
          {STEP_LABELS.map((label, index) => {
            const number = index + 1;
            const isDone = step.kind === 'done' || number < activeNumber;
            const isCurrent = step.kind !== 'done' && number === activeNumber;
            return (
              <div
                key={label}
                className={`stepper-item${isDone ? ' is-done' : ''}${isCurrent ? ' is-current' : ''}`}
                aria-current={isCurrent ? 'step' : undefined}
              >
                <span className="stepper-bar" aria-hidden="true" />
                <span className="stepper-label">{label}</span>
              </div>
            );
          })}
        </div>
      </header>

      {step.kind === 'term' && (
        <TermStep term={TERM_BY_ID[log.termId]} onContinue={onMarkTermSeen} />
      )}

      {step.kind === 'recall' && (
        <RecallStep
          key={step.cardId}
          card={CARD_BY_ID[step.cardId]}
          position={step.position}
          total={step.total}
          currentBox={state.cardProgress[step.cardId]?.box ?? 0}
          savedDraft={log.recallDrafts[step.cardId]}
          revealed={Boolean(log.revealedRecall[step.cardId])}
          onReveal={onRevealRecall}
          onRate={onRateRecall}
        />
      )}

      {step.kind === 'application' && (
        <ApplicationStep
          application={APPLICATION_BY_ID[log.applicationId]}
          log={log}
          onReveal={onRevealApplication}
          onRate={onRateApplication}
          onContinue={onContinueToMnemonic}
        />
      )}

      {step.kind === 'mnemonic' && (
        <MnemonicStep
          mnemonic={MNEMONIC_BY_ID[log.mnemonicId]}
          log={log}
          onReveal={onRevealMnemonic}
          onComplete={onCompleteDay}
        />
      )}

      {step.kind === 'done' && (
        <DonePanel
          log={log}
          dateLabel={dateLabel}
          term={TERM_BY_ID[log.termId]}
          mnemonic={MNEMONIC_BY_ID[log.mnemonicId]}
          onOpenTab={onOpenTab}
        />
      )}
    </div>
  );
}

function TermStep({ term, onContinue }: { term: Term; onContinue: () => void }) {
  return (
    <article className="panel step-panel" aria-labelledby="term-title">
      <div className="panel-top">
        <AreaTag areaId={term.area} />
        <span className="step-tag">Begriff des Tages</span>
      </div>
      <h2 id="term-title" className="display-title">
        {term.title}
      </h2>
      <div className="prose">
        {term.definition.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="key-box">
        <h3 className="mini-label">Kurz gefasst</h3>
        <ul className="bullet-list">
          {term.keyPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
      <button type="button" className="btn btn-primary btn-block" onClick={onContinue}>
        Weiter zum Abruf
        <ArrowRight />
      </button>
    </article>
  );
}

interface RecallStepProps {
  card: RecallCard;
  position: number;
  total: number;
  currentBox: Box;
  savedDraft?: string;
  revealed: boolean;
  onReveal: (cardId: string, draft: string) => void;
  onRate: (cardId: string, rating: Rating) => void;
}

const RATING_OPTIONS: { rating: Rating; label: string; hint: string }[] = [
  { rating: 'known', label: 'Gewusst', hint: 'Sicher abgerufen' },
  { rating: 'almost', label: 'Fast', hint: 'Teile haben gefehlt' },
  { rating: 'unknown', label: 'Nicht gewusst', hint: 'Nur wenig oder nichts' },
];

function RecallStep({
  card,
  position,
  total,
  currentBox,
  savedDraft,
  revealed,
  onReveal,
  onRate,
}: RecallStepProps) {
  const [draft, setDraft] = useState(savedDraft ?? '');
  const inputId = `recall-answer-${card.id}`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (draft.trim()) onReveal(card.id, draft);
  }

  return (
    <article className="panel step-panel" aria-labelledby="recall-title">
      <div className="panel-top">
        <AreaTag areaId={card.area} />
        <span className="step-tag">
          Abruf {position} von {total}
        </span>
      </div>
      <h2 id="recall-title" className="question-title">
        {card.prompt}
      </h2>

      {!revealed ? (
        <form className="answer-form" onSubmit={handleSubmit}>
          <label className="field-label" htmlFor={inputId}>
            Deine Antwort
          </label>
          <textarea
            id={inputId}
            className="textarea"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Stichpunkte reichen. Formuliere in eigenen Worten."
            rows={5}
            maxLength={1500}
            autoComplete="off"
            autoCapitalize="sentences"
          />
          <p className="field-note">Die Musterantwort erscheint erst nach dem Abgeben.</p>
          <button type="submit" className="btn btn-primary btn-block" disabled={!draft.trim()}>
            Antwort abgeben
            <ArrowRight />
          </button>
        </form>
      ) : (
        <>
          <AnswerReveal
            prompt="Musterantwort"
            points={card.answerPoints}
            ownAnswer={savedDraft ?? draft}
          />
          <div className="selfcheck" role="group" aria-labelledby="recall-rating-title">
            <div className="selfcheck-head">
              <h3 id="recall-rating-title" className="section-title">
                Selbstcheck
              </h3>
              <span className="selfcheck-note">Nächste Wiederholung</span>
            </div>
            <p className="field-note">
              Wähle ehrlich. Danach kommt die nächste Karte.
            </p>
            <div className="rating-options">
              {RATING_OPTIONS.map((option) => (
                <button
                  key={option.rating}
                  type="button"
                  className={`rating-button rating-${option.rating}`}
                  onClick={() => onRate(card.id, option.rating)}
                >
                  <span className="rating-copy">
                    <span className="rating-label">{option.label}</span>
                    <span className="rating-sub">{option.hint}</span>
                  </span>
                  <span className="rating-when">{ratingHint(currentBox, option.rating)}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </article>
  );
}

function AnswerReveal({
  prompt,
  points,
  ownAnswer,
}: {
  prompt: string;
  points: string[];
  ownAnswer: string;
}) {
  return (
    <section className="reveal" aria-label={prompt}>
      <h3 className="section-title">{prompt}</h3>
      <ul className="bullet-list">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <details className="own-answer">
        <summary>Deine Antwort ansehen</summary>
        <p>{ownAnswer}</p>
      </details>
    </section>
  );
}

interface ApplicationStepProps {
  application: Application;
  log: DayLog;
  onReveal: (draft: string) => void;
  onRate: (rating: SelfRating) => void;
  onContinue: () => void;
}

const SELF_RATINGS: { rating: SelfRating; label: string }[] = [
  { rating: 'fit', label: 'Stimmig' },
  { rating: 'partly', label: 'Teilweise' },
  { rating: 'not', label: 'Nicht stimmig' },
];

function ApplicationStep({
  application,
  log,
  onReveal,
  onRate,
  onContinue,
}: ApplicationStepProps) {
  const [draft, setDraft] = useState(log.applicationDraft);
  const inputId = 'application-answer';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (draft.trim()) onReveal(draft);
  }

  return (
    <article className="panel step-panel" aria-labelledby="application-title">
      <div className="panel-top">
        <AreaTag areaId={application.area} />
        <span className="step-tag">Anwendungsfall</span>
      </div>
      <h2 id="application-title" className="display-title">
        {application.title}
      </h2>
      <p className="prose">{application.scenario}</p>
      <div className="task-box">
        <h3 className="mini-label">Aufgabe</h3>
        <p>{application.task}</p>
      </div>

      {!log.applicationRevealed ? (
        <form className="answer-form" onSubmit={handleSubmit}>
          <label className="field-label" htmlFor={inputId}>
            Deine Antwort
          </label>
          <textarea
            id={inputId}
            className="textarea"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Antworte in Stichpunkten. Nenne Begründungen."
            rows={6}
            maxLength={2500}
            autoComplete="off"
          />
          <p className="field-note">Die Musterlösung erscheint nach dem Abgeben.</p>
          <button type="submit" className="btn btn-primary btn-block" disabled={!draft.trim()}>
            Antwort abgeben
            <ArrowRight />
          </button>
        </form>
      ) : (
        <>
          <section className="reveal" aria-label="Musterlösung">
            <h3 className="section-title">Musterlösung</h3>
            <ul className="bullet-list">
              {application.solutionPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="quality-note">{application.qualityNote}</p>
            <details className="own-answer">
              <summary>Deine Antwort ansehen</summary>
              <p>{log.applicationDraft}</p>
            </details>
          </section>

          <div className="selfcheck" role="group" aria-labelledby="application-rating-title">
            <div className="selfcheck-head">
              <h3 id="application-rating-title" className="section-title">
                Selbstbewertung
              </h3>
              <span className="selfcheck-note">Freiwillig</span>
            </div>
            <p className="field-note">Es gibt keine automatische Bewertung. Vergleiche selbst.</p>
            <div className="pill-options">
              {SELF_RATINGS.map((option) => {
                const active = log.applicationRating === option.rating;
                return (
                  <button
                    key={option.rating}
                    type="button"
                    className={`pill-button${active ? ' is-selected' : ''}`}
                    aria-pressed={active}
                    onClick={() => onRate(option.rating)}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button type="button" className="btn btn-primary btn-block" onClick={onContinue}>
            Weiter zum Merksatz
            <ArrowRight />
          </button>
        </>
      )}
    </article>
  );
}

interface MnemonicStepProps {
  mnemonic: Mnemonic;
  log: DayLog;
  onReveal: (draft: string) => void;
  onComplete: () => void;
}

function MnemonicStep({ mnemonic, log, onReveal, onComplete }: MnemonicStepProps) {
  const [draft, setDraft] = useState(log.mnemonicDraft);
  const inputId = 'mnemonic-answer';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (draft.trim()) onReveal(draft);
  }

  return (
    <article className="panel step-panel" aria-labelledby="mnemonic-title">
      <div className="panel-top">
        <AreaTag areaId={mnemonic.area} />
        <span className="step-tag">Merksatz</span>
      </div>
      <h2 id="mnemonic-title" className="display-title">
        Bring den Kern auf einen Satz.
      </h2>
      <p className="prose">{mnemonic.prompt}</p>

      {!log.mnemonicRevealed ? (
        <form className="answer-form" onSubmit={handleSubmit}>
          <label className="field-label" htmlFor={inputId}>
            Dein Merksatz
          </label>
          <textarea
            id={inputId}
            className="textarea textarea-short"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Schreibe deinen eigenen Satz."
            rows={3}
            maxLength={500}
            autoComplete="off"
          />
          <p className="field-note">Ein eigener Satz bleibt besser haften als ein fremder.</p>
          <button type="submit" className="btn btn-primary btn-block" disabled={!draft.trim()}>
            Muster-Merksatz zeigen
            <ArrowRight />
          </button>
        </form>
      ) : (
        <>
          <section className="reveal" aria-label="Muster-Merksatz">
            <h3 className="section-title">Muster-Merksatz</h3>
            <blockquote className="quote">{mnemonic.sample}</blockquote>
            <details className="own-answer" open>
              <summary>Dein Merksatz</summary>
              <p>{log.mnemonicDraft}</p>
            </details>
          </section>
          <button type="button" className="btn btn-primary btn-block" onClick={onComplete}>
            Tag abschließen
            <CheckMark />
          </button>
        </>
      )}
    </article>
  );
}

function DonePanel({
  log,
  dateLabel,
  term,
  mnemonic,
  onOpenTab,
}: {
  log: DayLog;
  dateLabel: string;
  term: Term;
  mnemonic: Mnemonic;
  onOpenTab: (tab: 'karten' | 'fortschritt') => void;
}) {
  const counts = ratingCounts(log);
  const hasUnknown = log.recallCardIds.some(
    (cardId) => log.recallRatings[cardId] === 'unknown',
  );
  const tomorrowText = hasUnknown
    ? 'Nicht gewusste Karten kommen morgen wieder.'
    : 'Die nächsten Wiederholungen stehen in deinen Fächern.';

  return (
    <section className="panel completion-panel" aria-labelledby="done-title">
      <div className="completion-mark" aria-hidden="true">
        <CheckMark />
      </div>
      <p className="eyebrow">Erledigt</p>
      <h2 id="done-title" className="display-title">
        Tagesrunde abgeschlossen
      </h2>
      <p className="prose">{dateLabel}. Dein Fortschritt ist auf diesem Gerät gespeichert.</p>

      <dl className="result-grid" aria-label="Ergebnis der Abrufkarten">
        <div className="result-cell">
          <dt>Gewusst</dt>
          <dd>{counts.known}</dd>
        </div>
        <div className="result-cell">
          <dt>Fast</dt>
          <dd>{counts.almost}</dd>
        </div>
        <div className="result-cell">
          <dt>Nicht gewusst</dt>
          <dd>{counts.unknown}</dd>
        </div>
      </dl>
      <p className="next-note">{tomorrowText}</p>

      <div className="recap">
        <p className="mini-label">Begriff des Tages</p>
        <h3 className="recap-title">{term.title}</h3>
        <p className="mini-label">Dein Merksatz</p>
        <blockquote className="quote quote-small">{log.mnemonicDraft}</blockquote>
        <p className="recap-sample">
          <span className="mini-label">Muster:</span> {mnemonic.sample}
        </p>
      </div>

      <div className="button-stack">
        <button
          type="button"
          className="btn btn-primary btn-block"
          onClick={() => onOpenTab('fortschritt')}
        >
          Fortschritt ansehen
          <ArrowRight />
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-block"
          onClick={() => onOpenTab('karten')}
        >
          Karten und Fächer ansehen
        </button>
      </div>
    </section>
  );
}

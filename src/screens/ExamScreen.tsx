import { useLayoutEffect, useState } from 'react';
import { CheckMark, ChevronDown } from '../components/ui';
import { EXAM_DATE, EXAM_PARTS, EXAM_SITUATION, EXAM_TASKS } from '../data/exam';

/**
 * „Deine Prüfung“: die vier Aufgaben der AP2 vom 25.11.2026 mit Wortlaut in kurz,
 * Sprech-Kette und Lösung. Der Mündlich-Modus deckt die Lösung Stichpunkt für Stichpunkt auf.
 */
export function ExamScreen() {
  const [oral, setOral] = useState(false);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(0);
  const total = EXAM_PARTS.length;

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [oral, index]);

  function openOral() {
    setOral(true);
    setIndex(0);
    setRevealed(0);
  }

  function closeOral() {
    setOral(false);
    setIndex(0);
    setRevealed(0);
  }

  if (!oral) {
    return (
      <div className="screen exam-screen" data-testid="exam-screen">
        <header className="page-head kette-head">
          <div>
            <p className="eyebrow">AP2 · {EXAM_DATE}</p>
            <h1 className="page-title">Deine Prüfung</h1>
          </div>
          <button
            type="button"
            className="btn btn-primary print-button"
            data-testid="exam-start-oral"
            onClick={openOral}
          >
            Mündlich üben
          </button>
        </header>

        <p className="exam-situation">{EXAM_SITUATION}</p>

        <div className="exam-grid" data-testid="exam-grid">
          {EXAM_TASKS.map((task) => (
            <article
              key={task.id}
              className="chain-card exam-card"
              data-testid={`exam-${task.id}`}
            >
              <header className="exam-card-head">
                <h2 className="chain-topic">
                  Aufgabe {task.number}: {task.title}
                </h2>
                <span className="exam-points">{task.points} P</span>
              </header>

              <div className="exam-parts">
                {task.parts.map((part) => (
                  <section
                    key={part.id}
                    className="exam-part"
                    data-testid={`exam-part-${part.id}`}
                  >
                    <div className="exam-part-head">
                      <h3 className="exam-part-label">{part.label}</h3>
                      <span className="exam-points">{part.points} P</span>
                    </div>

                    <p className="exam-short">{part.short}</p>

                    <ol className="chain-steps" aria-label={`Sprech-Kette ${part.label}`}>
                      {part.steps.map((step) => (
                        <li key={step} className="chain-step">
                          {step}
                        </li>
                      ))}
                    </ol>

                    <div className="exam-solution">
                      <p className="exam-solution-title">Lösung</p>
                      <ul className="exam-solution-list" aria-label={`Lösung ${part.label}`}>
                        {part.solution.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </section>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  if (index >= total) {
    return (
      <div className="screen oral-end" data-testid="exam-oral-end">
        <header className="page-head">
          <p className="eyebrow">{total} Teilaufgaben</p>
          <h1 className="page-title">Alle durch</h1>
        </header>
        <div className="button-stack">
          <button
            type="button"
            className="btn btn-primary btn-block"
            onClick={() => {
              setIndex(0);
              setRevealed(0);
            }}
          >
            Von vorn
          </button>
          <button type="button" className="btn btn-ghost btn-block" onClick={closeOral}>
            Zur Übersicht
          </button>
        </div>
      </div>
    );
  }

  const { task, part } = EXAM_PARTS[index];
  const complete = revealed >= part.solution.length;

  function revealNext() {
    setRevealed((current) => Math.min(part.solution.length, current + 1));
  }

  function nextPart() {
    setIndex((current) => current + 1);
    setRevealed(0);
  }

  return (
    <div
      className="round-screen oral-screen exam-oral-screen"
      data-testid="exam-oral-screen"
      data-part={part.id}
    >
      <div className="round-meta">
        <div
          className="round-progress"
          role="progressbar"
          aria-label={`Teil ${index + 1} von ${total}`}
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={index + 1}
        >
          {EXAM_PARTS.map((entry) => (
            <span
              key={entry.part.id}
              className={`round-seg${EXAM_PARTS.indexOf(entry) <= index ? ' is-on' : ''}`}
            />
          ))}
        </div>
        <span className="round-count" aria-hidden="true">
          {index + 1} / {total}
        </span>
      </div>

      <article className="round-card oral-card" data-testid="exam-oral-card" data-task-type="exam">
        <div className="card-top">
          <span className="type-tag">Mündlich</span>
          <span className="topic-tag">
            Aufgabe {task.number} · {part.label} · {part.points} P
          </span>
          <button type="button" className="btn btn-ghost exam-back" onClick={closeOral}>
            Übersicht
          </button>
        </div>

        <h1 className="card-question oral-question">{part.question}</h1>

        {revealed === 0 && (
          <button
            type="button"
            className="btn btn-primary btn-block oral-show"
            onClick={() => setRevealed(1)}
          >
            Antwort zeigen
          </button>
        )}

        {revealed > 0 && (
          <div className="oral-answer" data-testid="exam-oral-answer">
            <ol
              className={`chain-steps oral-steps${complete ? '' : ' is-tappable'}`}
              aria-label={`Lösung ${part.label}`}
              onClick={complete ? undefined : revealNext}
            >
              {part.solution.map((point, position) => {
                const shown = position < revealed;
                return (
                  <li
                    key={point}
                    className={`chain-step${shown ? '' : ' is-hidden'}`}
                    data-testid={shown ? 'exam-oral-step' : 'exam-oral-step-hidden'}
                    aria-hidden={shown ? undefined : true}
                  >
                    {shown ? point : '···'}
                  </li>
                );
              })}
            </ol>

            {!complete && (
              <button
                type="button"
                className="btn btn-ghost btn-block oral-next"
                onClick={revealNext}
              >
                Nächster Punkt
                <ChevronDown />
              </button>
            )}

            {complete && (
              <div className="oral-actions" role="group" aria-label="Bewertung">
                <button type="button" className="oral-btn oral-sat" onClick={nextPart}>
                  <CheckMark size={24} />
                  <span>Saß</span>
                </button>
                <button
                  type="button"
                  className="oral-btn oral-again"
                  onClick={() => setRevealed(0)}
                >
                  <span>Nochmal</span>
                </button>
              </div>
            )}
          </div>
        )}
      </article>
    </div>
  );
}

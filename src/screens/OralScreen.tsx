import { useLayoutEffect, useState } from 'react';
import { CheckMark, ChevronDown } from '../components/ui';
import { CHAINS } from '../data/chains';
import { topicTitle } from '../data/topics';

/** Mündlich-Modus: Frage groß, laut antworten, Kette Schritt für Schritt aufdecken, Saß oder Nochmal. */
export function OralScreen() {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(0);
  const total = CHAINS.length;

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [index]);

  if (index >= total) {
    return (
      <div className="screen oral-end" data-testid="oral-end">
        <header className="page-head">
          <p className="eyebrow">{total} Themen</p>
          <h1 className="page-title">Alle durch</h1>
        </header>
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
      </div>
    );
  }

  const chain = CHAINS[index];
  const complete = revealed >= chain.steps.length;

  function revealNext() {
    setRevealed((current) => Math.min(chain.steps.length, current + 1));
  }

  function nextTopic() {
    setIndex((current) => current + 1);
    setRevealed(0);
  }

  return (
    <div className="round-screen oral-screen" data-testid="oral-screen" data-topic={chain.topic}>
      <div className="round-meta">
        <div
          className="round-progress"
          role="progressbar"
          aria-label={`Thema ${index + 1} von ${total}`}
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={index + 1}
        >
          {CHAINS.map((entry, position) => (
            <span
              key={entry.topic}
              className={`round-seg${position <= index ? ' is-on' : ''}`}
            />
          ))}
        </div>
        <span className="round-count" aria-hidden="true">
          {index + 1} / {total}
        </span>
      </div>

      <article
        className="round-card oral-card"
        data-testid="oral-card"
        data-task-type="oral"
      >
        <div className="card-top">
          <span className="type-tag">Mündlich</span>
          <span className="topic-tag">{topicTitle(chain.topic)}</span>
        </div>

        <h1 className="card-question oral-question">{chain.question}</h1>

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
          <div className="oral-answer" data-testid="oral-answer">
            <ol
              className={`chain-steps oral-steps${complete ? '' : ' is-tappable'}`}
              aria-label={`Kette ${topicTitle(chain.topic)}`}
              onClick={complete ? undefined : revealNext}
            >
              {chain.steps.map((step, position) => {
                const shown = position < revealed;
                return (
                  <li
                    key={step}
                    className={`chain-step${shown ? '' : ' is-hidden'}`}
                    data-testid={shown ? 'oral-step' : 'oral-step-hidden'}
                    aria-hidden={shown ? undefined : true}
                  >
                    {shown ? step : '···'}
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
                <button type="button" className="oral-btn oral-sat" onClick={nextTopic}>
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

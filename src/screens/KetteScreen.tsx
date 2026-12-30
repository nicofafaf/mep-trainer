import { CHAINS } from '../data/chains';
import { topicTitle } from '../data/topics';

/** Kompaktblatt: alle Themen als kleine Karten, zuerst die Kette, darunter die Frage. */
export function KetteScreen() {
  return (
    <div className="screen kette-screen">
      <header className="page-head kette-head">
        <div>
          <p className="eyebrow">{CHAINS.length} Themen</p>
          <h1 className="page-title">Kette</h1>
        </div>
        <button type="button" className="btn btn-ghost print-button" onClick={() => window.print()}>
          Drucken / PDF
        </button>
      </header>

      <div className="chain-grid" data-testid="chain-grid">
        {CHAINS.map((chain) => (
          <article
            key={chain.topic}
            className="chain-card"
            data-testid={`chain-${chain.topic}`}
          >
            <h2 className="chain-topic">{topicTitle(chain.topic)}</h2>
            <ol className="chain-steps" aria-label={`Kette ${topicTitle(chain.topic)}`}>
              {chain.steps.map((step) => (
                <li key={step} className="chain-step">
                  {step}
                </li>
              ))}
            </ol>
            <p className="chain-question">{chain.question}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

import { AREAS } from '../data/areas';
import { ALL_CARDS } from '../data/cards';
import { formatDateShort } from '../lib/dates';
import { BOXES, BOX_DESCRIPTIONS, BOX_NAMES, boxCounts, cardBox, dueByBox } from '../lib/schedule';
import type { AppState } from '../types';

export function CardsScreen({ state, today }: { state: AppState; today: string }) {
  const counts = boxCounts(ALL_CARDS, state.cardProgress);
  const due = dueByBox(ALL_CARDS, state.cardProgress, today);

  return (
    <div className="screen">
      <header className="page-head">
        <p className="eyebrow">Wiederholung</p>
        <h1 className="page-title">Karten</h1>
        <p className="lede">
          Fünf Fächer. Jede Karte kommt wieder, wenn sie fällig ist.
        </p>
        <ul className="facts-row" aria-label="Kartenbestand">
          <li>{ALL_CARDS.length} Karten</li>
          <li>10 Bereiche</li>
          <li>{counts[0]} neu</li>
        </ul>
      </header>

      <section className="rules-note" aria-label="So wandern Karten">
        <p>
          <strong>Gewusst</strong> bringt eine Karte in ein späteres Fach, neue Karten direkt nach
          3 Tage. <strong>Fast</strong> geht ein Fach zurück. <strong>Nicht gewusst</strong> kommt
          morgen wieder. Pro Tag sind drei Abrufkarten eingeplant.
        </p>
      </section>

      <section aria-labelledby="boxes-title">
        <div className="section-head">
          <h2 id="boxes-title" className="section-title">
            Die fünf Fächer
          </h2>
          <span className="section-meta">Fach 0 bis 4</span>
        </div>
        <ol className="panel box-list">
          {BOXES.map((box) => {
            const count = counts[box];
            const dueInBox = due[box];
            return (
              <li className="box-row" key={box}>
                <span className="box-index" aria-hidden="true">
                  {String(box).padStart(2, '0')}
                </span>
                <div className="box-copy">
                  <div className="box-head">
                    <h3>
                      <span className="visually-hidden">Fach {box}: </span>
                      {BOX_NAMES[box]}
                    </h3>
                    <span className="box-count">
                      {count} {count === 1 ? 'Karte' : 'Karten'}
                    </span>
                  </div>
                  <p className="box-desc">{BOX_DESCRIPTIONS[box]}</p>
                  {box > 0 && dueInBox > 0 && (
                    <p className="box-due">{dueInBox} heute fällig</p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="archive" aria-labelledby="archive-title">
        <div className="section-head">
          <h2 id="archive-title" className="section-title">
            Kartenbestand
          </h2>
          <span className="section-meta">Nach Bereichen</span>
        </div>
        <div className="archive-groups">
          {AREAS.map((area) => {
            const areaCards = ALL_CARDS.filter((card) => card.area === area.id);
            return (
              <details className="archive-group" key={area.id}>
                <summary>
                  <span className="archive-num" aria-hidden="true">
                    {String(area.id).padStart(2, '0')}
                  </span>
                  <span className="archive-title">{area.title}</span>
                  <span className="archive-count">{areaCards.length} Karten</span>
                </summary>
                <ul className="archive-list">
                  {areaCards.map((card) => {
                    const progress = state.cardProgress[card.id];
                    const box = cardBox(progress);
                    const meta = progress
                      ? `Fach ${box} · ${BOX_NAMES[box]} · fällig am ${formatDateShort(progress.due)}`
                      : 'neu · Fach Heute';
                    return (
                      <li key={card.id}>
                        <p className="archive-prompt">{card.prompt}</p>
                        <p className="archive-meta">
                          <span className="card-id">{card.id}</span> · {meta}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </details>
            );
          })}
        </div>
      </section>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { mepHint, parseWrittenPoints, requiredOralPoints } from '../lib/mep';
import {
  areaProgress,
  computeStreak,
  openTodayCount,
  totalCompletedDays,
  weakestAreas,
} from '../lib/progress';
import { BOX_NAMES } from '../lib/schedule';
import type { AppState } from '../types';

interface ProgressScreenProps {
  state: AppState;
  today: string;
  onMepChange: (points: number) => void;
  onRequestReset: () => void;
}

export function ProgressScreen({ state, today, onMepChange, onRequestReset }: ProgressScreenProps) {
  const streak = computeStreak(state.logs, today);
  const daysLearned = totalCompletedDays(state.logs);
  const openToday = openTodayCount(state.logs[today]);
  const stats = areaProgress(state.cardProgress, today);
  const weakest = weakestAreas(stats);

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
        <p className="eyebrow">Übersicht</p>
        <h1 className="page-title">Fortschritt</h1>
        <p className="lede">Alles bleibt auf diesem Gerät. Kein Konto, keine Übertragung.</p>
      </header>

      <section className="metrics" aria-label="Lernstand">
        <div className="metric">
          <span className="metric-label">Tage in Folge</span>
          <strong className="metric-value" data-testid="streak-value">
            {streak}
          </strong>
          <span className="metric-note">Serie</span>
        </div>
        <div className="metric">
          <span className="metric-label">Tage gelernt</span>
          <strong className="metric-value" data-testid="days-value">
            {daysLearned}
          </strong>
          <span className="metric-note">gesamt</span>
        </div>
        <div className="metric">
          <span className="metric-label">Heute fällig</span>
          <strong className="metric-value" data-testid="due-value">
            {openToday}
          </strong>
          <span className="metric-note">Abruf</span>
        </div>
      </section>

      <section className="panel mep-panel" aria-labelledby="mep-title">
        <div className="panel-heading">
          <div>
            <p className="mini-label">Prüfungsrechner</p>
            <h2 id="mep-title" className="display-title display-title-small">
              MEP-Rechner
            </h2>
          </div>
          <span className="formula" aria-label="Formel: 150 minus 2 mal schriftlich">
            150 − 2 × schriftlich
          </span>
        </div>
        <p className="prose">
          Schriftliche Punkte eingeben. Der Rechner zeigt, wie viele Punkte du mündlich brauchst.
        </p>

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
            Ganze Zahl von 0 bis 100. Startwert ist 43.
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
          <div className="mep-result-copy">
            <span className="mini-label">Punkte mündlich nötig</span>
            <p>{needed === null ? 'Gib zuerst deine schriftlichen Punkte ein.' : mepHint(needed)}</p>
          </div>
        </div>
      </section>

      <section className="panel areas-panel" aria-labelledby="areas-title">
        <div className="panel-heading">
          <div>
            <p className="mini-label">Zehn Bereiche</p>
            <h2 id="areas-title" className="display-title display-title-small">
              Fortschritt je Bereich
            </h2>
          </div>
        </div>
        <p className="prose">
          Der Wert steigt mit jedem sicheren Abruf. Er entspricht dem durchschnittlichen Kartenfach
          im Bereich.
        </p>
        <ul className="area-list">
          {stats.map((stat) => (
            <li className="area-row" key={stat.area} data-testid={`area-progress-${stat.area}`}>
              <div className="area-head">
                <h3>
                  <span className="area-num" aria-hidden="true">
                    {String(stat.area).padStart(2, '0')}
                  </span>
                  {stat.title}
                </h3>
                <span className="area-value">{stat.mastery} %</span>
              </div>
              <div
                className="bar"
                role="progressbar"
                aria-label={`Fortschritt ${stat.title}`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={stat.mastery}
                aria-valuetext={`${stat.mastery} Prozent`}
              >
                <span className="bar-fill" style={{ width: `${stat.mastery}%` }} />
              </div>
              <p className="area-meta">
                {stat.started === 0
                  ? 'Noch keine Karte begonnen'
                  : `${stat.started} von ${stat.total} Karten begonnen`}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="weak-title">
        <div className="section-head">
          <h2 id="weak-title" className="section-title">
            Schwächste Bereiche
          </h2>
          <span className="section-meta">Nach Fortschritt</span>
        </div>
        {weakest.length === 0 ? (
          <p className="empty-note">
            Noch keine Bewertung. Nach deiner ersten Tagesrunde erscheinen hier die Bereiche mit dem
            meisten Nachholbedarf.
          </p>
        ) : (
          <ol className="weak-list">
            {weakest.map((stat, index) => (
              <li className="weak-row" key={stat.area}>
                <span className="weak-rank" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="weak-copy">
                  <h3>{stat.title}</h3>
                  <p>
                    {stat.mastery} % Fortschritt · {stat.started} von {stat.total} Karten begonnen
                  </p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="panel install-panel" aria-labelledby="install-title">
        <p className="mini-label">Auf dem iPhone</p>
        <h2 id="install-title" className="display-title display-title-small">
          Zum Home-Bildschirm
        </h2>
        <p className="prose">
          In Safari öffnen, auf „Teilen“ tippen und „Zum Home-Bildschirm“ wählen. Danach startet die
          App wie eine eigene Anwendung und funktioniert auch ohne Netz.
        </p>
      </section>

      <section className="panel danger-panel" aria-labelledby="reset-title">
        <p className="mini-label">Neu beginnen</p>
        <h2 id="reset-title" className="display-title display-title-small">
          Alles zurücksetzen
        </h2>
        <p className="prose">
          Löscht Fortschritt, Kartenfächer, Tagesrunde und den MEP-Rechner auf diesem Gerät. Das
          lässt sich nicht rückgängig machen.
        </p>
        <button type="button" className="btn btn-danger btn-block" onClick={onRequestReset}>
          Alles zurücksetzen
        </button>
      </section>

      <p className="footnote">
        <span className="footnote-line">
          MEP Lernwerk · Fachinformatiker Anwendungsentwicklung · IHK AO 2020
        </span>
        <span className="footnote-line">
          Lokal gespeichert · Kartenfächer: {BOX_NAMES[1]}, {BOX_NAMES[2]}, {BOX_NAMES[3]},{' '}
          {BOX_NAMES[4]}
        </span>
      </p>
    </div>
  );
}

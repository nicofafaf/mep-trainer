import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { todayKey } from './lib/dates';
import * as session from './lib/session';
import { clearState, loadState, saveState } from './lib/storage';
import { CardsScreen } from './screens/CardsScreen';
import { ProgressScreen } from './screens/ProgressScreen';
import { TodayScreen } from './screens/TodayScreen';
import type { AppState, Rating, SelfRating } from './types';

type Tab = 'heute' | 'karten' | 'fortschritt';

const TABS: { id: Tab; index: string; label: string }[] = [
  { id: 'heute', index: '01', label: 'Heute' },
  { id: 'karten', index: '02', label: 'Karten' },
  { id: 'fortschritt', index: '03', label: 'Fortschritt' },
];

export default function App() {
  const [today, setToday] = useState<string>(() => todayKey());
  const [state, setState] = useState<AppState>(() => {
    const loaded = loadState(today);
    return loaded ?? session.ensureDayLog(session.createInitialState(), today);
  });
  const [tab, setTab] = useState<Tab>('heute');
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [tab]);

  useEffect(() => {
    const syncDate = () => {
      if (document.visibilityState !== 'visible') return;
      setToday(todayKey());
    };
    document.addEventListener('visibilitychange', syncDate);
    window.addEventListener('focus', syncDate);
    return () => {
      document.removeEventListener('visibilitychange', syncDate);
      window.removeEventListener('focus', syncDate);
    };
  }, []);

  useEffect(() => {
    setState((previous) => session.ensureDayLog(previous, today));
  }, [today]);

  const log = state.logs[today];

  function handleReset() {
    const nextToday = todayKey();
    clearState();
    const fresh = session.resetState(nextToday);
    setToday(nextToday);
    setState(fresh);
    saveState(fresh);
    setTab('heute');
    dialogRef.current?.close();
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#inhalt">
        Zum Inhalt springen
      </a>

      <header className="topbar">
        <div className="topbar-inner">
          <button
            type="button"
            className="brand"
            onClick={() => setTab('heute')}
            aria-label="MEP Lernwerk, zur Tagesrunde"
          >
            <span className="brand-seal" aria-hidden="true">
              M
            </span>
            <span className="brand-copy">
              <span className="brand-title">MEP Lernwerk</span>
              <span className="brand-sub">Planen eines Softwareproduktes</span>
            </span>
          </button>
        </div>
      </header>

      <main id="inhalt" className="main" tabIndex={-1}>
        {tab === 'heute' &&
          (log ? (
            <TodayScreen
              state={state}
              today={today}
              onMarkTermSeen={() => setState((prev) => session.markTermSeen(prev, today))}
              onRevealRecall={(cardId, draft) =>
                setState((prev) => session.revealRecall(prev, today, cardId, draft))
              }
              onRateRecall={(cardId, rating: Rating) =>
                setState((prev) => session.rateRecall(prev, today, cardId, rating))
              }
              onRevealApplication={(draft) =>
                setState((prev) => session.revealApplication(prev, today, draft))
              }
              onRateApplication={(rating: SelfRating) =>
                setState((prev) => session.setApplicationRating(prev, today, rating))
              }
              onContinueToMnemonic={() =>
                setState((prev) => session.continueToMnemonic(prev, today))
              }
              onRevealMnemonic={(draft) =>
                setState((prev) => session.revealMnemonic(prev, today, draft))
              }
              onCompleteDay={() => setState((prev) => session.completeDay(prev, today))}
              onOpenTab={(nextTab) => setTab(nextTab)}
            />
          ) : (
            <div className="screen" aria-busy="true" />
          ))}

        {tab === 'karten' && <CardsScreen state={state} today={today} />}

        {tab === 'fortschritt' && (
          <ProgressScreen
            state={state}
            today={today}
            onMepChange={(points) => setState((prev) => session.setMepWritten(prev, points))}
            onRequestReset={() => dialogRef.current?.showModal()}
          />
        )}
      </main>

      <nav className="bottom-nav" aria-label="Hauptnavigation">
        <div className="bottom-nav-inner">
          {TABS.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item${active ? ' is-active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={() => setTab(item.id)}
              >
                <span className="nav-index" aria-hidden="true">
                  {item.index}
                </span>
                <span className="nav-label">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <dialog
        ref={dialogRef}
        className="dialog"
        aria-labelledby="reset-dialog-title"
        aria-describedby="reset-dialog-text"
      >
        <div className="dialog-body">
          <p className="mini-label">Zurücksetzen</p>
          <h2 id="reset-dialog-title" className="display-title display-title-small">
            Wirklich neu beginnen?
          </h2>
          <p id="reset-dialog-text" className="prose">
            Fortschritt, Kartenfächer, Tagesrunde und MEP-Rechner werden auf diesem Gerät gelöscht.
            Das lässt sich nicht rückgängig machen.
          </p>
          <div className="dialog-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => dialogRef.current?.close()}
            >
              Abbrechen
            </button>
            <button type="button" className="btn btn-danger-solid" onClick={handleReset}>
              Fortschritt löschen
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}

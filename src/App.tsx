import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CrossMark } from './components/ui';
import { addDays, todayKey } from './lib/dates';
import { buildPlan, focusTopicsFor } from './lib/plan';
import { nextStepSentence } from './lib/round';
import {
  activeRound as findActiveRound,
  createInitialState,
  rateTask,
  resetState,
  revealAnswer,
  setMepWritten,
  startRound,
  submitAnswer,
} from './lib/session';
import { clearState, loadState, saveState } from './lib/storage';
import { AnalysisScreen, RoundResultScreen } from './screens/AnalysisScreen';
import { ExamScreen } from './screens/ExamScreen';
import { HomeScreen } from './screens/HomeScreen';
import { KetteScreen } from './screens/KetteScreen';
import { OralScreen } from './screens/OralScreen';
import { PlanScreen } from './screens/PlanScreen';
import { RoundScreen } from './screens/RoundScreen';
import type { AppState, Selfcheck, TaskAnswer } from './types';

type Tab = 'pruefung' | 'kette' | 'muendlich' | 'heute' | 'plan' | 'analyse';
type Screen = 'tabs' | 'round' | 'analysis';

const TABS: { id: Tab; index: string; label: string }[] = [
  { id: 'pruefung', index: '01', label: 'Prüfung' },
  { id: 'kette', index: '02', label: 'Kette' },
  { id: 'muendlich', index: '03', label: 'Mündlich' },
  { id: 'heute', index: '04', label: 'Heute' },
  { id: 'plan', index: '05', label: 'Plan' },
  { id: 'analyse', index: '06', label: 'Analyse' },
];

export default function App() {
  const [today, setToday] = useState<string>(() => todayKey());
  const [state, setState] = useState<AppState>(() => loadState() ?? createInitialState());
  const [tab, setTab] = useState<Tab>('pruefung');
  const [view, setView] = useState<Screen>('tabs');
  const [finishedId, setFinishedId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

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

  const plan = buildPlan(today, state.topicStates);
  const active = findActiveRound(state);
  const finishedRound =
    finishedId === null
      ? undefined
      : state.rounds.find((round) => round.id === finishedId && round.completedAt);
  const screen: Screen =
    view === 'round' && active ? 'round' : view === 'analysis' && finishedRound ? 'analysis' : 'tabs';
  const wideTab =
    screen === 'tabs' && (tab === 'pruefung' || tab === 'kette' || tab === 'muendlich');
  const focusBar = screen !== 'tabs' || wideTab;

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [tab, screen, finishedId]);

  const doneToday = state.rounds.some((round) => round.date === today && round.completedAt);

  function goHome() {
    setView('tabs');
    setTab('heute');
    setFinishedId(null);
  }

  function openMain() {
    setView('tabs');
    setTab('pruefung');
    setFinishedId(null);
  }

  function handleStart() {
    if (!active) {
      setState((previous) =>
        startRound(
          previous,
          today,
          focusTopicsFor(buildPlan(today, previous.topicStates), previous.topicStates),
        ),
      );
    }
    setView('round');
  }

  function handleAnswer(taskId: string, answer: TaskAnswer) {
    if (!active) return;
    setState((previous) => submitAnswer(previous, active.id, taskId, answer));
  }

  function handleReveal(taskId: string, draft?: string) {
    if (!active) return;
    setState((previous) => revealAnswer(previous, active.id, taskId, draft));
  }

  function handleRate(taskId: string, selfcheck: Selfcheck) {
    if (!active) return;
    setState((previous) => rateTask(previous, active.id, taskId, selfcheck));
  }

  function handleFinished(roundId: string) {
    setFinishedId(roundId);
    setView('analysis');
  }

  function handleReset() {
    const nextToday = todayKey();
    const fresh = resetState();
    clearState();
    setToday(nextToday);
    setState(fresh);
    saveState(fresh);
    setTab('heute');
    setView('tabs');
    setFinishedId(null);
    dialogRef.current?.close();
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#inhalt">
        Zum Inhalt springen
      </a>

      <header className="topbar">
        <div className={`topbar-inner${focusBar ? ' topbar-inner-focus' : ''}`}>
          <button
            type="button"
            className="brand"
            onClick={openMain}
            aria-label="MEP Lernwerk, zur Startseite"
          >
            <span className="brand-seal" aria-hidden="true">
              M
            </span>
            <span className="brand-copy">
              <span className="brand-title">MEP Lernwerk</span>
              <span className="brand-sub">Planen eines Softwareproduktes</span>
            </span>
          </button>

          {screen === 'round' && (
            <button
              type="button"
              className="topbar-close"
              aria-label="Runde schließen"
              onClick={goHome}
            >
              <CrossMark size={26} />
            </button>
          )}
        </div>
      </header>

      <main
        id="inhalt"
        className={`main${screen === 'tabs' ? '' : ' main-focus'}${wideTab ? ' main-wide' : ''}`}
        tabIndex={-1}
      >
        {screen === 'round' && active && (
          <RoundScreen
            round={active}
            onAnswer={handleAnswer}
            onReveal={handleReveal}
            onRate={handleRate}
            onFinished={handleFinished}
          />
        )}

        {screen === 'analysis' && finishedRound && (
          <RoundResultScreen
            round={finishedRound}
            nextStep={nextStepSentence(
              finishedRound.analysis ?? [],
              buildPlan(addDays(today, 1), state.topicStates)[0],
            )}
            onDone={goHome}
            onOpenPlan={() => {
              setView('tabs');
              setTab('plan');
              setFinishedId(null);
            }}
          />
        )}

        {screen === 'tabs' && tab === 'pruefung' && <ExamScreen key="pruefung" />}

        {screen === 'tabs' && tab === 'kette' && <KetteScreen />}

        {screen === 'tabs' && tab === 'muendlich' && <OralScreen />}

        {screen === 'tabs' && tab === 'heute' && (
          <HomeScreen hasActiveRound={Boolean(active)} doneToday={doneToday} onStart={handleStart} />
        )}

        {screen === 'tabs' && tab === 'plan' && (
          <PlanScreen plan={plan} topicStates={state.topicStates} doneToday={doneToday} />
        )}

        {screen === 'tabs' && tab === 'analyse' && (
          <AnalysisScreen
            state={state}
            today={today}
            onMepChange={(points) => setState((previous) => setMepWritten(previous, points))}
            onRequestReset={() => dialogRef.current?.showModal()}
          />
        )}
      </main>

      {screen === 'tabs' && (
        <nav className="bottom-nav" aria-label="Hauptnavigation">
          <div className="bottom-nav-inner">
            {TABS.map((item) => {
              const isActive = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-item${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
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
      )}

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
          <p id="reset-dialog-text" className="dialog-text">
            Runden, Analyse und MEP-Rechner werden auf diesem Gerät gelöscht.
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

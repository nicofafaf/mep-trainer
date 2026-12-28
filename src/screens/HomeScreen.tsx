import { ArrowRight, CheckMark } from '../components/ui';

interface HomeScreenProps {
  hasActiveRound: boolean;
  doneToday: boolean;
  onStart: () => void;
}

/** The start page shows only "Heute: 1 Ding" and one start button. */
export function HomeScreen({ hasActiveRound, doneToday, onStart }: HomeScreenProps) {
  const label = hasActiveRound ? 'Weiter' : doneToday ? 'Noch eins starten' : 'Starten';

  return (
    <section className="home" aria-labelledby="home-title">
      <div className="home-mark" aria-hidden="true">
        <span>1</span>
      </div>
      <h1 id="home-title" className="home-title">
        <span className="home-kicker">Heute:</span> 1 Ding
      </h1>
      {doneToday && !hasActiveRound && (
        <p className="home-done">
          <CheckMark size={20} />
          Heute erledigt
        </p>
      )}
      <button type="button" className="btn btn-primary btn-home" onClick={onStart}>
        {label}
        <ArrowRight />
      </button>
    </section>
  );
}

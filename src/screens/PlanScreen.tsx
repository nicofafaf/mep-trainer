import { CheckMark } from '../components/ui';
import { topicTitle } from '../data/topics';
import { formatPlanDate } from '../lib/dates';
import { PLAN_END, PLAN_MINUTES, STATUS_LABEL, type PlanDay } from '../lib/plan';
import type { TopicId, TopicState, TopicStatus } from '../types';

interface PlanScreenProps {
  plan: PlanDay[];
  topicStates: Partial<Record<TopicId, TopicState>>;
  doneToday: boolean;
}

export function PlanScreen({ plan, topicStates, doneToday }: PlanScreenProps) {
  return (
    <div className="screen">
      <header className="page-head">
        <p className="eyebrow">Bis 07.01.2027</p>
        <h1 className="page-title">Plan</h1>
        <p className="lede">15–20 Minuten pro Tag. Rote Themen zuerst.</p>
      </header>

      {plan.length === 0 ? (
        <p className="empty-note">Der Lernplan endet am 07.01.2027 mit der Abnahme.</p>
      ) : (
        <ol className="plan-list" aria-label={`Lernplan bis ${PLAN_END}`} data-testid="plan-list">
          {plan.map((day) => {
            const [weekday, dayMonth] = formatPlanDate(day.date).split(', ');
            const done = day.isToday && doneToday;
            const flag = day.isToday ? 'Heute' : '';

            return (
              <li
                key={day.date}
                className={`plan-day${day.isToday ? ' is-today' : ''}${done ? ' is-done' : ''}`}
                data-testid={`plan-day-${day.date}`}
                data-focus={day.focus.join(' ')}
              >
                <div className="plan-date" aria-hidden="true">
                  <span className="plan-weekday">{weekday}</span>
                  <span className="plan-daynum">{dayMonth}</span>
                </div>

                <div className="plan-main">
                  {flag && (
                    <p className="plan-flag">
                      {done && <CheckMark size={18} />}
                      {flag}
                    </p>
                  )}
                  <ul className="plan-topics">
                    {day.focus.map((topic) => {
                      const status: TopicStatus = topicStates[topic]?.status ?? 'new';
                      return (
                        <li key={topic}>
                          <span className={`plan-dot dot-${status}`} aria-hidden="true" />
                          <span>{topicTitle(topic)}</span>
                          <span className="visually-hidden">, {STATUS_LABEL[status]}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <span className="plan-time">{PLAN_MINUTES}</span>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

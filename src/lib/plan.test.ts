import { describe, expect, it } from 'vitest';
import { TOPIC_IDS } from '../data/topics';
import { buildPlan, focusTopicsFor, orderedTopics, PLAN_END, PLAN_MINUTES } from './plan';

describe('Lernplan bis 07.01.2027', () => {
  it('läuft ab dem 28.12.2026 bis zum 07.01.2027 und plant 15–20 Minuten pro Tag', () => {
    const plan = buildPlan('2026-12-28', {});
    expect(plan).toHaveLength(11);
    expect(plan[0].date).toBe('2026-12-28');
    expect(plan[plan.length - 1].date).toBe(PLAN_END);
    expect(plan[0].isToday).toBe(true);
    for (const day of plan) {
      expect(day.minutes).toBe(PLAN_MINUTES);
      expect(day.focus).toHaveLength(2);
      expect(new Set(day.focus).size).toBe(2);
    }
    const covered = new Set(plan.flatMap((day) => day.focus));
    for (const topic of TOPIC_IDS) {
      expect(covered.has(topic), topic).toBe(true);
    }
  });

  it('legt die Abnahme auf den letzten Tag, den 07.01.2027', () => {
    const plan = buildPlan('2026-12-28', {});
    const last = plan[plan.length - 1];
    expect(last.isFinal).toBe(true);
    expect(last.focus[0]).toBe('abnahme');
    expect(buildPlan('2027-01-07', {})).toHaveLength(1);
    expect(buildPlan('2027-01-07', {})[0].focus).toContain('abnahme');
  });

  it('schiebt rote Themen automatisch nach vorn', () => {
    const plan = buildPlan('2026-12-29', {
      risiko: { status: 'red', lastDate: '2026-12-28', rounds: 1 },
      lastenheft: { status: 'green', lastDate: '2026-12-28', rounds: 1 },
    });
    expect(plan[0].focus[0]).toBe('risiko');
    expect(plan[0].focus).not.toContain('lastenheft');
    expect(orderedTopics({})).toEqual([...TOPIC_IDS]);
  });

  it('plant mehrere rote Themen vor gelben, neuen und grünen Themen', () => {
    const plan = buildPlan('2026-12-29', {
      testplan: { status: 'red', rounds: 1 },
      gantt: { status: 'red', rounds: 1 },
      anforderungen: { status: 'yellow', rounds: 1 },
      lastenheft: { status: 'green', rounds: 1 },
    });
    expect(plan[0].focus).toEqual(['gantt', 'testplan']);
    expect(plan[1].focus[0]).toBe('anforderungen');
  });

  it('behält ein rotes Abnahme-Thema schon vor dem letzten Tag im Plan', () => {
    const plan = buildPlan('2026-12-29', {
      abnahme: { status: 'red', rounds: 1 },
    });
    expect(plan[0].focus).toContain('abnahme');
    expect(plan[plan.length - 1].focus).toContain('abnahme');
  });

  it('endet nach dem 07.01. und fokussiert dann die schwächsten Themen', () => {
    expect(buildPlan('2027-01-08', {})).toEqual([]);
    const focus = focusTopicsFor([], {
      risiko: { status: 'red', rounds: 1 },
      gantt: { status: 'yellow', rounds: 1 },
    });
    expect(focus).toEqual(['risiko', 'gantt']);
  });
});

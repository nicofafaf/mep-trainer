import { describe, expect, it } from 'vitest';
import {
  DEFAULT_WRITTEN_POINTS,
  mepHint,
  parseWrittenPoints,
  requiredOralPoints,
} from './mep';

describe('MEP-Rechner', () => {
  it('startet mit 43 schriftlichen Punkten und zeigt 64 mündliche Punkte', () => {
    expect(DEFAULT_WRITTEN_POINTS).toBe(43);
    expect(requiredOralPoints(DEFAULT_WRITTEN_POINTS)).toBe(64);
  });

  it.each([
    [0, 150],
    [20, 110],
    [24, 102],
    [25, 100],
    [43, 64],
    [50, 50],
    [60, 30],
    [70, 10],
    [74, 2],
    [75, 0],
    [80, 0],
    [100, 0],
  ])('rechnet bei %i schriftlichen Punkten %i mündliche Punkte aus', (written, expected) => {
    expect(requiredOralPoints(written)).toBe(expected);
  });

  it('prüft die Formel 150 minus 2 mal schriftlich', () => {
    for (const written of [30, 43, 48, 55, 62, 70]) {
      expect(requiredOralPoints(written)).toBe(150 - 2 * written);
    }
  });

  it('akzeptiert nur ganze Zahlen von 0 bis 100', () => {
    expect(parseWrittenPoints('43')).toBe(43);
    expect(parseWrittenPoints(' 0 ')).toBe(0);
    expect(parseWrittenPoints('100')).toBe(100);
    expect(parseWrittenPoints('')).toBeNull();
    expect(parseWrittenPoints('101')).toBeNull();
    expect(parseWrittenPoints('-1')).toBeNull();
    expect(parseWrittenPoints('4.3')).toBeNull();
    expect(parseWrittenPoints('4a')).toBeNull();
    expect(parseWrittenPoints('hundert')).toBeNull();
  });

  it('gibt verständliche Hinweise aus', () => {
    expect(mepHint(64)).toContain('64 Punkten');
    expect(mepHint(0)).toContain('bereits erreicht');
    expect(mepHint(120)).toContain('nicht möglich');
  });
});

import { describe, expect, it } from 'vitest';
import { calculateConsecutiveLosses, calculateRelegationDelta, calculateStreakSummary } from '../src/lib/streak';
import type { Match, StandingsRow } from '../src/types/match';

const match = (result: Match['result'], id?: string): Match => ({ id: id ?? result, opponent: 'Test FC', date: '2026-07-01', result, score: '0 — 1', home: true });
const row = (position: number, points: number, goalDifference: number): StandingsRow => ({ position, team: `Team ${position}`, played: 10, points, goalDifference, form: ['D'] });

describe('Man Dan FC losing-streak logic', () => {
  it('returns zero for an empty match list', () => expect(calculateConsecutiveLosses([])).toBe(0));
  it('counts only the trailing losses', () => expect(calculateConsecutiveLosses([match('L', '1'), match('W', '2'), match('L', '3'), match('L', '4')])).toBe(2));
  it('resets after a win or draw', () => {
    expect(calculateConsecutiveLosses([match('L'), match('W')])).toBe(0);
    expect(calculateConsecutiveLosses([match('L'), match('D')])).toBe(0);
  });
  it('handles a single-match history', () => expect(calculateStreakSummary([match('L')]).consecutiveLosses).toBe(1));
});

describe('second-from-bottom relegation delta', () => {
  it('calculates points and goal-difference gaps', () => {
    const delta = calculateRelegationDelta([row(10, 24, -8), row(11, 22, -10), row(12, 16, -17), row(13, 13, -21)]);
    expect(delta.target?.position).toBe(12);
    expect(delta.pointsToSafety).toBe(6);
    expect(delta.pointsAboveBottom).toBe(3);
    expect(delta.goalDifferenceToSafety).toBe(7);
    expect(delta.goalDifferenceAboveBottom).toBe(4);
  });
  it('preserves zero gaps when points and goal difference are tied', () => {
    const delta = calculateRelegationDelta([row(1, 10, 0), row(2, 8, -2), row(3, 8, -2), row(4, 8, -2)]);
    expect(delta.pointsToSafety).toBe(0);
    expect(delta.pointsAboveBottom).toBe(0);
    expect(delta.goalDifferenceToSafety).toBe(0);
  });
  it('returns null safety gaps when there are fewer than two rows', () => {
    const delta = calculateRelegationDelta([row(1, 4, 1)]);
    expect(delta.target).toBeNull();
    expect(delta.pointsToSafety).toBeNull();
  });
});

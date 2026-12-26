import type { Match, RelegationDelta, StandingsRow, StreakSummary } from '../types/match';

export const calculateConsecutiveLosses = (matches: readonly Match[]): number => {
  let streak = 0;
  for (let index = matches.length - 1; index >= 0; index -= 1) {
    if (matches[index]?.result !== 'L') break;
    streak += 1;
  }
  return streak;
};

export const calculateStreakSummary = (matches: readonly Match[]): StreakSummary => {
  const consecutiveLosses = calculateConsecutiveLosses(matches);
  const lastMatch = matches.at(-1) ?? null;
  return { consecutiveLosses, lastMatch, status: consecutiveLosses >= 3 ? 'critical' : consecutiveLosses > 0 ? 'watch' : 'stable' };
};

export const calculateRelegationDelta = (standings: readonly StandingsRow[]): RelegationDelta => {
  if (standings.length < 2) return { target: null, safety: null, bottom: standings.at(-1) ?? null, pointsToSafety: null, pointsAboveBottom: null, goalDifferenceToSafety: null, goalDifferenceAboveBottom: null };
  const target = standings.at(-2) ?? null;
  const safety = standings.at(-3) ?? null;
  const bottom = standings.at(-1) ?? null;
  return {
    target,
    safety,
    bottom,
    pointsToSafety: target && safety ? safety.points - target.points : null,
    pointsAboveBottom: target && bottom ? target.points - bottom.points : null,
    goalDifferenceToSafety: target && safety ? safety.goalDifference - target.goalDifference : null,
    goalDifferenceAboveBottom: target && bottom ? target.goalDifference - bottom.goalDifference : null,
  };
};

export type MatchResult = 'W' | 'D' | 'L';

export interface Match {
  id: string;
  opponent: string;
  date: string;
  result: MatchResult;
  score: string;
  home: boolean;
}

export interface StandingsRow {
  position: number;
  team: string;
  played: number;
  points: number;
  goalDifference: number;
  form: MatchResult[];
}

export interface StreakSummary {
  consecutiveLosses: number;
  lastMatch: Match | null;
  status: 'critical' | 'watch' | 'stable';
}

export interface RelegationDelta {
  target: StandingsRow | null;
  safety: StandingsRow | null;
  bottom: StandingsRow | null;
  pointsToSafety: number | null;
  pointsAboveBottom: number | null;
  goalDifferenceToSafety: number | null;
  goalDifferenceAboveBottom: number | null;
}

export interface FanReactionStory {
  id: string;
  author: string;
  handle: string;
  quote: string;
  mood: 'anger' | 'hope' | 'grit';
  matchLabel: string;
  avatar: string;
}

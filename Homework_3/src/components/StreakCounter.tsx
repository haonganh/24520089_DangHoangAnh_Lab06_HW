import type { StreakSummary } from '../types/match';

interface StreakCounterProps {
  summary: StreakSummary;
}

export const StreakCounter = ({ summary }: StreakCounterProps) => (
  <section className={`streak-banner ${summary.status}`} aria-labelledby="streak-heading" aria-live="polite">
    <div className="streak-icon" aria-hidden="true">!</div>
    <div className="streak-copy"><p className="eyebrow">Live match state / 01</p><h2 id="streak-heading">Man Dan FC is on a <strong>{summary.consecutiveLosses}-match losing streak</strong></h2><p>{summary.lastMatch ? `Last result: ${summary.lastMatch.score} vs ${summary.lastMatch.opponent}.` : 'No matches have been recorded yet.'}</p></div>
    <div className="streak-value" aria-label={`${summary.consecutiveLosses} consecutive losses`}>{summary.consecutiveLosses}<small>losses</small></div>
  </section>
);

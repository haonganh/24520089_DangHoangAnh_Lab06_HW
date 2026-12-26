import type { RelegationDelta, StandingsRow } from '../types/match';

interface StandingsTableProps {
  standings: readonly StandingsRow[];
  delta: RelegationDelta;
}

export const StandingsTable = ({ standings, delta }: StandingsTableProps) => (
  <section className="standings-panel" aria-labelledby="standings-heading">
    <div className="panel-heading"><div><p className="eyebrow">League pressure / 02</p><h2 id="standings-heading">The table is talking</h2></div><span className="panel-status">Updated live</span></div>
    <div className="table-wrap"><table><caption>Current Man Dan FC league standings and relegation pressure</caption><thead><tr><th scope="col">Pos</th><th scope="col">Club</th><th scope="col">P</th><th scope="col">GD</th><th scope="col">Pts</th><th scope="col">Form</th></tr></thead><tbody>{standings.map((row) => { const isTarget = row.position === delta.target?.position; return <tr key={row.team} className={isTarget ? 'target-row' : ''}><td>{row.position.toString().padStart(2, '0')}</td><td><strong>{row.team}</strong>{isTarget && <span className="relegation-label">2nd from bottom</span>}</td><td>{row.played}</td><td className={row.goalDifference < 0 ? 'negative' : ''}>{row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}</td><td><strong>{row.points}</strong></td><td><span className="form-dots" aria-label={`Recent form ${row.form.join(', ')}`}>{row.form.map((result, index) => <span key={`${row.team}-${index}`} className={`form-dot ${result.toLowerCase()}`} aria-hidden="true" />)}</span></td></tr>; })}</tbody></table></div>
    <div className="delta-strip"><div><span className="delta-label">Gap to safety</span><strong>{delta.pointsToSafety ?? '—'} <small>pts</small></strong><span className="delta-sub">{delta.goalDifferenceToSafety ?? '—'} GD</span></div><div><span className="delta-label">Above bottom</span><strong>{delta.pointsAboveBottom ?? '—'} <small>pts</small></strong><span className="delta-sub">{delta.goalDifferenceAboveBottom ?? '—'} GD</span></div><p>The second-from-bottom spot is a warning, not a verdict. Every point still changes the shape of the season.</p></div>
  </section>
);

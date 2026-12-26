import { FanReactionStories } from './components/FanReactionStories';
import { StandingsTable } from './components/StandingsTable';
import { StreakCounter } from './components/StreakCounter';
import { calculateRelegationDelta, calculateStreakSummary } from './lib/streak';
import type { FanReactionStory, Match, StandingsRow } from './types/match';
import './styles.css';

const matches: readonly Match[] = [
  { id: 'm1', opponent: 'Binh Duong', date: '2026-07-18', result: 'L', score: '0 — 2', home: true },
  { id: 'm2', opponent: 'Ha Noi FC', date: '2026-07-12', result: 'D', score: '1 — 1', home: false },
  { id: 'm3', opponent: 'Nam Dinh', date: '2026-07-05', result: 'L', score: '0 — 1', home: true },
  { id: 'm4', opponent: 'Hai Phong', date: '2026-06-28', result: 'L', score: '0 — 1', home: false },
  { id: 'm5', opponent: 'Thanh Hoa', date: '2026-06-21', result: 'L', score: '0 — 2', home: true },
];

const standings: readonly StandingsRow[] = [
  { position: 10, team: 'Quang Nam', played: 22, points: 24, goalDifference: -8, form: ['W', 'D', 'L', 'W', 'D'] },
  { position: 11, team: 'Hoang Anh Gia Lai', played: 22, points: 22, goalDifference: -10, form: ['D', 'L', 'W', 'L', 'D'] },
  { position: 12, team: 'Man Dan FC', played: 22, points: 16, goalDifference: -17, form: ['L', 'L', 'L', 'D', 'L'] },
  { position: 13, team: 'Da Nang', played: 22, points: 13, goalDifference: -21, form: ['L', 'D', 'L', 'L', 'L'] },
];

const stories: readonly FanReactionStory[] = [
  { id: 's1', author: 'Minh Anh', handle: '@minhanh_mdfc', quote: 'We are allowed to be angry. But the next ninety minutes still belong to us.', mood: 'anger', matchLabel: 'After MD 0 — 2 BDU', avatar: 'MA' },
  { id: 's2', author: 'Bao Long', handle: '@baolongstand', quote: 'The table looks cold. The ground does not. Keep showing up and make them hear us.', mood: 'hope', matchLabel: 'South Stand / 18.07', avatar: 'BL' },
  { id: 's3', author: 'Thu Ha', handle: '@thuhafc', quote: 'No one is bigger than the shirt. Not the run, not the noise, not the fear.', mood: 'grit', matchLabel: 'Matchday journal / 22', avatar: 'TH' },
];

const Dashboard = () => {
  const summary = calculateStreakSummary(matches);
  const delta = calculateRelegationDelta(standings);
  return <div className="app-shell"><header className="site-header"><a className="brand" href="#top" aria-label="Man Dan FC tracker home"><span className="brand-mark">M<span>D</span></span><span>Man Dan FC<br /><strong>Crisis tracker</strong></span></a><nav aria-label="Dashboard sections"><a href="#streak">The streak</a><a href="#table">The table</a><a href="#stories">The stands</a></nav><span className="live-pill"><i />Live dashboard</span></header><main id="top"><section className="hero"><div><p className="eyebrow"><span className="signal-dot" />2026 season / matchweek 22</p><h1>Survive the<br /><em>season.</em></h1><p className="hero-intro">A live read on Man Dan FC’s fight to stay up — every loss counted, every point tracked, every voice kept in the room.</p><div className="hero-statline"><span><strong>{summary.consecutiveLosses}</strong><small>consecutive losses</small></span><span><strong>{delta.target?.position ?? '—'}<sup>th</sup></strong><small>league position</small></span><span><strong>{delta.target?.points ?? '—'}</strong><small>points on board</small></span></div></div><div className="hero-graphic" aria-label="Man Dan FC season pressure gauge" role="img"><div className="gauge"><span className="gauge-number">{summary.consecutiveLosses}</span><span className="gauge-label">match run</span></div><span className="graphic-note note-top">relegation line / 2nd from bottom</span><span className="graphic-note note-bottom">the season is still live</span></div></section><div className="ticker"><span>● Live from the south stand</span><span>Last match / 18 JUL 2026</span><span>Next match / 25 JUL 2026</span><span>● All eyes on matchweek 23</span></div><div id="streak"><StreakCounter summary={summary} /></div><div id="table"><StandingsTable standings={standings} delta={delta} /></div><div id="stories"><FanReactionStories stories={stories} /></div></main><footer className="site-footer"><span>Man Dan FC / Crisis tracker</span><span>Built for the fight · Data updates after every match</span><a href="#top">Back to top ↑</a></footer></div>;
};

export const App = Dashboard;

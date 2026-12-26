import { useState } from 'react';
import type { FanReactionStory } from '../types/match';

interface FanReactionStoriesProps { stories: readonly FanReactionStory[]; }

export const FanReactionStories = ({ stories }: FanReactionStoriesProps) => {
  const [active, setActive] = useState(0);
  const story = stories[active];
  if (!story) return null;
  return <section className="stories-section" aria-labelledby="stories-heading"><div className="panel-heading"><div><p className="eyebrow">The stands / 03</p><h2 id="stories-heading">Post-match reactions</h2></div><div className="story-controls"><button type="button" onClick={() => setActive((index) => (index - 1 + stories.length) % stories.length)} aria-label="Previous fan reaction">←</button><button type="button" onClick={() => setActive((index) => (index + 1) % stories.length)} aria-label="Next fan reaction">→</button></div></div><article className={`reaction-card ${story.mood}`}><div className="reaction-avatar" aria-hidden="true">{story.avatar}</div><div className="reaction-content"><p className="reaction-quote">“{story.quote}”</p><div className="reaction-meta"><strong>{story.author}</strong><span>{story.handle}</span><span>{story.matchLabel}</span></div></div><span className="reaction-count">0{active + 1} / 0{stories.length}</span></article><div className="story-tabs" role="tablist" aria-label="Choose a fan reaction">{stories.map((item, index) => <button key={item.id} type="button" role="tab" aria-selected={index === active} onClick={() => setActive(index)}>{item.author}</button>)}</div></section>;
};

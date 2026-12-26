import { useState } from 'react';
import type { Story } from '../types/post';

interface StoriesCarouselProps {
  stories: Story[];
}

export const StoriesCarousel = ({ stories }: StoriesCarouselProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStory = stories[activeIndex];

  if (!activeStory) return null;

  const move = (direction: -1 | 1) => {
    setActiveIndex((index) => (index + direction + stories.length) % stories.length);
  };

  return (
    <section className="stories" aria-labelledby="stories-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Field notes / 01</p>
          <h2 id="stories-title">Incident Stories</h2>
        </div>
        <div className="story-controls" aria-label="Story controls">
          <button type="button" className="icon-button" onClick={() => move(-1)} aria-label="Previous story">←</button>
          <button type="button" className="icon-button" onClick={() => move(1)} aria-label="Next story">→</button>
        </div>
      </div>
      <div className={`story-feature story-${activeStory.accent}`}>
        <img src={activeStory.imageUrl} alt="" loading="lazy" />
        <div className="story-copy">
          <span className="story-index">0{activeIndex + 1} / 0{stories.length}</span>
          <h3>{activeStory.title}</h3>
          <p>{activeStory.summary}</p>
          <button type="button" className="text-button">Read incident brief <span aria-hidden="true">↗</span></button>
        </div>
      </div>
      <div className="story-dots" role="tablist" aria-label="Choose an incident story">
        {stories.map((story, index) => (
          <button
            key={story._id}
            type="button"
            role="tab"
            aria-selected={activeIndex === index}
            aria-label={`Show ${story.title}`}
            onClick={() => setActiveIndex(index)}
            className={activeIndex === index ? 'is-active' : ''}
          />
        ))}
      </div>
    </section>
  );
};

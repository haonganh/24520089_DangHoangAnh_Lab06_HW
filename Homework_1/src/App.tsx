import { EvidencePostCard } from './components/EvidencePostCard';
import { EvidenceUploadForm } from './components/EvidenceUploadForm';
import { StoriesCarousel } from './components/StoriesCarousel';
import { useSocialFeed } from './hooks/useSocialFeed';
import { StorySchema } from './types/post';
import './styles.css';

const stories = StorySchema.array().parse([
  { _id: 'story-1', title: 'The evening the timeline changed', summary: 'A first-person record of what happened, what was saved, and why it matters now.', accent: 'cyan', imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80' },
  { _id: 'story-2', title: 'What the city remembers', summary: 'Fragments, voices, and the quiet details that do not make it into a headline.', accent: 'green', imageUrl: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=900&q=80' },
  { _id: 'story-3', title: 'A record is a form of care', summary: 'How the community keeps evidence legible, safe, and available to the people who need it.', accent: 'amber', imageUrl: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80' },
]);

export const App = () => {
  const { posts, isLoading, error, addOptimisticPost } = useSocialFeed();
  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Justice for Himass TanVuu home"><span className="brand-mark">J<span>F</span></span><span>Justice for<br /><strong>Himass TanVuu</strong></span></a>
        <nav aria-label="Primary navigation"><a href="#stories">Stories</a><a href="#feed">Evidence feed</a><a href="#publish">Publish</a></nav>
        <button type="button" className="connect-button">Connect wallet <span aria-hidden="true">↗</span></button>
      </header>
      <main id="top">
        <section className="hero"><div className="hero-copy"><p className="eyebrow signal"><span className="signal-dot" />Live evidence archive</p><h1>Keep the record<br /><em>in our hands.</em></h1><p className="hero-intro">A community-built archive for truth, context, and the people who refuse to let important stories disappear.</p><div className="hero-actions"><a className="primary-link" href="#feed">Explore the feed <span aria-hidden="true">↓</span></a><a className="quiet-link" href="#publish">Add your evidence</a></div></div><div className="hero-art" aria-label="Community evidence archive illustration" role="img"><span className="orbit orbit-one" /><span className="orbit orbit-two" /><span className="art-center">JF<span>TV</span></span><span className="art-label label-top">archive / 001</span><span className="art-label label-bottom">verified by community</span></div></section>
        <div className="ticker" aria-label="Archive status"><span>● Archive online</span><span>1,284 records preserved</span><span>Last sync 4 min ago</span><span>● Community verified</span></div>
        <div id="stories"><StoriesCarousel stories={stories} /></div>
        <section className="feed-section" id="feed" aria-labelledby="feed-title"><div className="section-heading feed-heading"><div><p className="eyebrow">The living record / 02</p><h2 id="feed-title">Evidence feed</h2></div><button type="button" className="filter-button">Newest first <span aria-hidden="true">⌄</span></button></div><div className="feed-grid">{isLoading && <p className="empty-state">Loading the record…</p>}{error && <p className="empty-state">{error}</p>}{!isLoading && !error && posts.length === 0 && <p className="empty-state">No evidence yet. Be the first to add context.</p>}{posts.map((post) => <EvidencePostCard key={post._id} post={post} />)}</div></section>
        <section id="publish" className="publish-section" aria-labelledby="publish-title"><div className="publish-note"><p className="eyebrow">Your turn / 03</p><h2 id="publish-title">Make the record<br /><em>harder to erase.</em></h2><p>Upload a source, add the context only you can provide, and help someone else find the truth later.</p></div><EvidenceUploadForm onOptimisticPost={addOptimisticPost} /></section>
      </main>
      <footer className="site-footer"><span>© 2026 Justice for Himass TanVuu</span><span>Built with care by the community</span><a href="#top">Back to top ↑</a></footer>
    </div>
  );
};

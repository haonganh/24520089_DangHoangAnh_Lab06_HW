import { useState } from 'react';
import type { Post } from '../types/post';

interface PostCardProps {
  post: Post;
}

export const EvidencePostCard = ({ post }: PostCardProps) => {
  const [verified, setVerified] = useState(false);

  return (
    <article className="evidence-card">
      <header className="card-header">
        <div className="avatar" aria-hidden="true">{post.username.slice(0, 1).toUpperCase()}</div>
        <div>
          <h3>{post.username}</h3>
          <time dateTime={post.createdAt}>{new Date(post.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</time>
        </div>
        <span className="card-tag">Evidence</span>
      </header>
      <img src={post.mediaUrl} alt={post.caption} loading="lazy" className="media-preview" />
      <div className="card-body">
        <p>{post.caption}</p>
        <button type="button" className={`verify-button ${verified ? 'is-verified' : ''}`} aria-pressed={verified} onClick={() => setVerified((current) => !current)}>
          <span aria-hidden="true">{verified ? '✓' : '＋'}</span>
          {verified ? 'Evidence verified' : 'Verify evidence'}
        </button>
      </div>
    </article>
  );
};

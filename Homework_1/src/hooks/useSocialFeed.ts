import { useCallback, useEffect, useState } from 'react';
import Pusher from 'pusher-js';
import { fetchPosts } from '../lib/api';
import { RealtimePostEventSchema, type Post } from '../types/post';

const mergeUniquePosts = (current: Post[], incoming: Post[]): Post[] => {
  const byId = new Map<string, Post>();
  [...incoming, ...current].forEach((post) => byId.set(post._id, post));
  return [...byId.values()].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
};

export const useSocialFeed = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const addOptimisticPost = useCallback((post: Post) => {
    setPosts((current) => mergeUniquePosts(current, [post]));
  }, []);

  useEffect(() => {
    let active = true;
    void fetchPosts()
      .then((loadedPosts) => {
        if (active) setPosts((current) => mergeUniquePosts(current, loadedPosts));
      })
      .catch(() => {
        if (active) setError('The evidence feed is unavailable. Try refreshing in a moment.');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    const pusherKey = import.meta.env.VITE_PUSHER_KEY;
    const pusherCluster = import.meta.env.VITE_PUSHER_CLUSTER;
    if (!pusherKey || !pusherCluster) {
      return () => {
        active = false;
      };
    }

    const pusher = new Pusher(pusherKey, { cluster: pusherCluster });
    const channel = pusher.subscribe('evidence-feed');
    const handleCreated = (rawEvent: unknown) => {
      const parsedEvent = RealtimePostEventSchema.safeParse(rawEvent);
      if (parsedEvent.success) setPosts((current) => mergeUniquePosts(current, [parsedEvent.data.post]));
    };
    channel.bind('post.created', handleCreated);

    return () => {
      active = false;
      channel.unbind_all();
      pusher.unsubscribe('evidence-feed');
      pusher.disconnect();
    };
  }, []);

  return { posts, isLoading, error, addOptimisticPost };
};

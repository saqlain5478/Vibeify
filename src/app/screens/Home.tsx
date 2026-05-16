import React from 'react';
import { StoriesBar } from '../components/StoriesBar';
import { PostCard } from '../components/PostCard';
import { useAppContext } from '../context/AppContext';

export function Home() {
  const { posts, stories } = useAppContext();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0f1e]">
      <StoriesBar stories={stories} />
      <div className="pb-20">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

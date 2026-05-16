import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Post, User, Notification, Story, posts as initialPosts, currentUser as initialUser, stories as initialStories, notifications as initialNotifications } from '../data/mockData';

interface AppContextType {
  posts: Post[];
  currentUser: User;
  stories: Story[];
  notifications: Notification[];
  addPost: (post: Post) => void;
  toggleLike: (postId: string) => void;
  updateProfile: (user: Partial<User>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('stitch_social_posts');
    return saved ? JSON.parse(saved) : initialPosts;
  });

  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = localStorage.getItem('stitch_social_user');
    return saved ? JSON.parse(saved) : initialUser;
  });

  const [stories, setStories] = useState<Story[]>(() => {
    const saved = localStorage.getItem('stitch_social_stories');
    return saved ? JSON.parse(saved) : initialStories;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('stitch_social_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  useEffect(() => {
    localStorage.setItem('stitch_social_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('stitch_social_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('stitch_social_stories', JSON.stringify(stories));
  }, [stories]);

  useEffect(() => {
    localStorage.setItem('stitch_social_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const addPost = (post: Post) => {
    setPosts((prevPosts) => [post, ...prevPosts]);
  };

  const toggleLike = (postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const isLiked = !post.isLiked;
          return {
            ...post,
            isLiked,
            likes: isLiked ? post.likes + 1 : post.likes - 1,
          };
        }
        return post;
      })
    );
  };

  const updateProfile = (updates: Partial<User>) => {
    setCurrentUser((prevUser) => ({ ...prevUser, ...updates }));
  };

  return (
    <AppContext.Provider
      value={{
        posts,
        currentUser,
        stories,
        notifications,
        addPost,
        toggleLike,
        updateProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}

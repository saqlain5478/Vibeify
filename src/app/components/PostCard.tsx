import React, { useState } from 'react';
import { Heart, Send, Bookmark, MoreVertical, Link2, Flag, EyeOff, UserMinus } from 'lucide-react';
import { Post } from '../data/mockData';
import { toast } from 'sonner';
import { useAppContext } from '../context/AppContext';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const { toggleLike } = useAppContext();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLike = () => {
    toggleLike(post.id);
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    toast.success(isBookmarked ? 'Removed from saved' : 'Saved to bookmarks');
  };

  const handleShare = () => {
    const postUrl = `https://vibeify.app/p/${post.id}`;
    
    // Try modern clipboard API first, fall back to legacy method
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(postUrl)
        .then(() => {
          toast.success('Link copied to clipboard!');
        })
        .catch(() => {
          // Fallback: create temporary textarea
          fallbackCopyToClipboard(postUrl);
        });
    } else {
      // Fallback for insecure contexts or older browsers
      fallbackCopyToClipboard(postUrl);
    }
  };

  const fallbackCopyToClipboard = (text: string) => {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      document.execCommand('copy');
      toast.success('Link copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy link');
    }
    
    document.body.removeChild(textArea);
  };

  const handleCopyLink = () => {
    const postUrl = `https://vibeify.app/p/${post.id}`;
    
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(postUrl)
        .then(() => {
          toast.success('Link copied to clipboard!');
          setIsMenuOpen(false);
        })
        .catch(() => {
          fallbackCopyToClipboard(postUrl);
          setIsMenuOpen(false);
        });
    } else {
      fallbackCopyToClipboard(postUrl);
      setIsMenuOpen(false);
    }
  };

  const handleReport = () => {
    toast.success('Post reported');
    setIsMenuOpen(false);
  };

  const handleNotInterested = () => {
    toast.success('We\'ll show you fewer posts like this');
    setIsMenuOpen(false);
  };

  const handleUnfollow = () => {
    toast.success(`Unfollowed ${post.username}`);
    setIsMenuOpen(false);
  };

  return (
    <div className="bg-white dark:bg-[#0F172A] mb-6 border-b border-gray-200 dark:border-gray-800">{/* Header */}
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <img
              src={post.avatar}
              alt={post.username}
              className="w-9 h-9 rounded-full object-cover ring-2 ring-[#4F46E5]"
            />
            <span className="font-semibold text-sm dark:text-white">{post.username}</span>
          </div>
          <div className="relative">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
            >
              <MoreVertical className="w-5 h-5" />
            </button>

            {/* Context Menu */}
            {isMenuOpen && (
              <>
                {/* Backdrop */}
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setIsMenuOpen(false)}
                />
                
                {/* Menu */}
                <div className="absolute right-0 top-8 z-50 w-56 bg-white dark:bg-[#1E293B] rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                  <button
                    onClick={handleCopyLink}
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 text-left transition-colors"
                  >
                    <Link2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="text-sm font-medium dark:text-white">Copy link</span>
                  </button>
                  
                  <button
                    onClick={handleShare}
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 text-left transition-colors"
                  >
                    <Send className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="text-sm font-medium dark:text-white">Share to...</span>
                  </button>

                  <div className="border-t border-gray-200 dark:border-gray-700" />
                  
                  <button
                    onClick={handleNotInterested}
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 text-left transition-colors"
                  >
                    <EyeOff className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="text-sm font-medium dark:text-white">Not interested</span>
                  </button>
                  
                  <button
                    onClick={handleUnfollow}
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 text-left transition-colors"
                  >
                    <UserMinus className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="text-sm font-medium dark:text-white">Unfollow @{post.username}</span>
                  </button>

                  <div className="border-t border-gray-200 dark:border-gray-700" />
                  
                  <button
                    onClick={handleReport}
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-red-50 dark:hover:bg-red-900/20 text-left transition-colors"
                  >
                    <Flag className="w-5 h-5 text-red-600 dark:text-red-400" />
                    <span className="text-sm font-medium text-red-600 dark:text-red-400">Report</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Image */}
        <div className="relative">
          <img
            src={post.image}
            alt="Post"
            className="w-full aspect-square object-cover"
          />
        </div>

        {/* Actions */}
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-4">
              <button
                onClick={handleLike}
                className={`transition-all duration-200 ${
                  post.isLiked ? 'text-[#F43F5E] scale-110' : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                <Heart className={`w-7 h-7 ${post.isLiked ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={handleShare}
                className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
              >
                <Send className="w-7 h-7" />
              </button>
            </div>
            <button
              onClick={handleBookmark}
              className={`transition-all duration-200 ${
                isBookmarked ? 'text-[#4F46E5] scale-110' : 'text-gray-700 dark:text-gray-300'
              } hover:text-gray-900 dark:hover:text-white`}
            >
              <Bookmark className={`w-6 h-6 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Likes */}
          <div className="font-semibold text-sm dark:text-white mb-1">
            {post.likes.toLocaleString()} likes
          </div>

          {/* Caption */}
          <div className="text-sm dark:text-gray-300">
            <span className="font-semibold dark:text-white mr-2">{post.username}</span>
            {post.caption}
          </div>

          {/* Time */}
          <div className="text-xs text-gray-400 dark:text-gray-500 mt-1 uppercase">
            {post.timeAgo}
          </div>
        </div>
      </div>
  );
}
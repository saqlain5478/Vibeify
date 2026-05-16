import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Grid3X3, Bookmark, UserPlus, Share2 } from 'lucide-react';
import { exploreImages } from '../data/mockData';
import { toast } from 'sonner';
import { useAppContext } from '../context/AppContext';

export function Profile() {
  const navigate = useNavigate();
  const { currentUser } = useAppContext();
  const [activeTab, setActiveTab] = useState<'posts' | 'saved'>('posts');

  const userPosts = exploreImages.slice(0, 9);

  const handleShareProfile = () => {
    const profileUrl = `https://vibeify.app/@${currentUser.username}`;
    
    // Try modern clipboard API first, fall back to legacy method
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(profileUrl)
        .then(() => {
          toast.success('Profile link copied to clipboard!');
        })
        .catch(() => {
          // Fallback: create temporary textarea
          fallbackCopyToClipboard(profileUrl);
        });
    } else {
      // Fallback for insecure contexts or older browsers
      fallbackCopyToClipboard(profileUrl);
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
      toast.success('Profile link copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy link');
    }
    
    document.body.removeChild(textArea);
  };

  const handleEditProfile = () => {
    navigate('/app/edit-profile');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0f1e] pb-20">
      <div className="bg-white dark:bg-[#0F172A]">
        {/* Header - Removed Settings Button */}
        <div className="flex justify-between items-center px-4 py-3 border-b border-gray-200 dark:border-gray-800">
          <h1 className="text-xl font-semibold dark:text-white">
            {currentUser.name}
          </h1>
        </div>

        {/* Profile Info */}
        <div className="px-4 py-6">
          <div className="flex items-center gap-6 mb-6">
            {/* Avatar */}
            <img
              src={currentUser.avatar}
              alt={currentUser.username}
              className="w-20 h-20 rounded-full object-cover ring-2 ring-[#4F46E5]"
            />

            {/* Stats */}
            <div className="flex-1 flex justify-around">
              <div className="text-center">
                <div className="font-semibold text-lg dark:text-white">
                  {currentUser.posts}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Posts</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-lg dark:text-white">
                  {currentUser.followers.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Followers
                </div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-lg dark:text-white">
                  {currentUser.following}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Following
                </div>
              </div>
            </div>
          </div>

          {/* Name & Bio */}
          <div className="mb-4">
            <h2 className="font-semibold dark:text-white">{currentUser.name}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {currentUser.bio}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={handleEditProfile}
              className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-medium rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              Edit Profile
            </button>
            <button
              onClick={handleShareProfile}
              className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-medium rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex items-center justify-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              Share Profile
            </button>
            <button className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <UserPlus className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-t border-gray-200 dark:border-gray-800">
          <button
            onClick={() => setActiveTab('posts')}
            className={`flex-1 py-3 flex items-center justify-center gap-2 border-t-2 transition-colors ${
              activeTab === 'posts'
                ? 'border-[#4F46E5] text-[#4F46E5]'
                : 'border-transparent text-gray-400 dark:text-gray-500'
            }`}
          >
            <Grid3X3 className="w-5 h-5" />
            <span className="text-sm font-medium">POSTS</span>
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`flex-1 py-3 flex items-center justify-center gap-2 border-t-2 transition-colors ${
              activeTab === 'saved'
                ? 'border-[#4F46E5] text-[#4F46E5]'
                : 'border-transparent text-gray-400 dark:text-gray-500'
            }`}
          >
            <Bookmark className="w-5 h-5" />
            <span className="text-sm font-medium">SAVED</span>
          </button>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-3 gap-1 p-1">
        {userPosts.map((image, index) => (
          <div
            key={index}
            className="aspect-square relative overflow-hidden cursor-pointer group"
          >
            <img
              src={image}
              alt={`Post ${index + 1}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
          </div>
        ))}
      </div>
    </div>
  );
}
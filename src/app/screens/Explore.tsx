import React, { useState } from 'react';
import { Search, TrendingUp } from 'lucide-react';
import { exploreImages } from '../data/mockData';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '../components/ui/dialog';
import { PostCard } from '../components/PostCard';
import { useAppContext } from '../context/AppContext';

export function Explore() {
  const { posts } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPostIndex, setSelectedPostIndex] = useState<number | null>(null);

  const trendingTags = [
    '#photography',
    '#travel',
    '#food',
    '#fitness',
    '#art',
    '#nature',
  ];

  const handlePostClick = (index: number) => {
    // Map explore image index to a post (cycling through available posts)
    const postIndex = index % posts.length;
    setSelectedPostIndex(postIndex);
  };

  const handleClosePost = () => {
    setSelectedPostIndex(null);
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 dark:bg-[#0a0f1e] pb-20">
        {/* Search Bar */}
        <div className="bg-white dark:bg-[#0F172A] px-4 py-3 border-b border-gray-200 dark:border-gray-800 sticky top-14">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5] dark:text-white"
            />
          </div>
        </div>

        {/* Trending Tags */}
        <div className="bg-white dark:bg-[#0F172A] px-4 py-4 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-[#4F46E5]" />
            <span className="font-semibold text-sm dark:text-white">Trending</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {trendingTags.map((tag) => (
              <button
                key={tag}
                className="px-4 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-[#4F46E5] hover:text-white transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Images */}
        <div className="grid grid-cols-3 gap-1 p-1">
          {exploreImages.map((image, index) => (
            <button
              key={index}
              onClick={() => handlePostClick(index)}
              className="aspect-square relative overflow-hidden cursor-pointer group"
            >
              <img
                src={image}
                alt={`Explore ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </button>
          ))}
        </div>
      </div>

      {/* Post Detail Dialog */}
      <Dialog open={selectedPostIndex !== null} onOpenChange={handleClosePost}>
        <DialogContent className="max-w-5xl max-h-[90vh] p-0" aria-describedby="post-detail-description">
          <DialogTitle className="sr-only">
            Post from {selectedPostIndex !== null ? posts[selectedPostIndex].username : ''}
          </DialogTitle>
          <DialogDescription id="post-detail-description" className="sr-only">
            Detailed view of the selected post
          </DialogDescription>
          {selectedPostIndex !== null && (
            <div className="overflow-y-auto max-h-[90vh]">
              <PostCard post={posts[selectedPostIndex]} />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
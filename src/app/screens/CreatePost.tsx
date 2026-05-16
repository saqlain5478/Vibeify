import React, { useState } from 'react';
import { ArrowLeft, Upload, Image as ImageIcon, Film, Sliders } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useAppContext } from '../context/AppContext';
import { toast } from 'sonner';

export function CreatePost() {
  const navigate = useNavigate();
  const { addPost, currentUser } = useAppContext();
  const [caption, setCaption] = useState('');
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const handleFileSelect = () => {
    // Mock file selection
    setSelectedFile('https://images.unsplash.com/photo-1600257729950-13a634d32697?w=800&h=800&fit=crop');
  };

  const handlePost = () => {
    if (!selectedFile) return;

    addPost({
      id: Date.now().toString(),
      username: currentUser.username,
      avatar: currentUser.avatar,
      image: selectedFile,
      likes: 0,
      isLiked: false,
      caption: caption,
      comments: 0,
      timeAgo: 'Just now',
    });

    toast.success('Post created! 🎉');
    navigate('/app');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0f1e] pb-20">
      {/* Header */}
      <div className="bg-white dark:bg-[#0F172A] px-4 py-3 border-b border-gray-200 dark:border-gray-800 sticky top-14">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="font-semibold text-lg dark:text-white">Create Post</h1>
          <button
            onClick={handlePost}
            disabled={!selectedFile}
            className="text-[#4F46E5] font-semibold disabled:text-gray-400 disabled:cursor-not-allowed"
          >
            Post
          </button>
        </div>
      </div>

      <div className="max-w-lg mx-auto p-4">
        {/* Upload Area */}
        {!selectedFile ? (
          <div
            onClick={handleFileSelect}
            className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl p-12 text-center cursor-pointer hover:border-[#4F46E5] transition-colors bg-white dark:bg-[#0F172A]"
          >
            <Upload className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-semibold mb-2 dark:text-white">
              Upload Photo or Video
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
              Tap to browse your files
            </p>
            <div className="flex gap-4 justify-center">
              <button className="px-6 py-2 bg-[#4F46E5] text-white rounded-full font-medium hover:bg-[#4338CA] transition-colors flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                Photo
              </button>
              <button className="px-6 py-2 bg-[#F43F5E] text-white rounded-full font-medium hover:bg-[#E11D48] transition-colors flex items-center gap-2">
                <Film className="w-4 h-4" />
                Video
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Preview */}
            <div className="mb-6 relative rounded-2xl overflow-hidden bg-white dark:bg-[#0F172A]">
              <img
                src={selectedFile}
                alt="Preview"
                className="w-full aspect-square object-cover"
              />
              <button
                onClick={() => setSelectedFile(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                ×
              </button>
            </div>

            {/* Filters */}
            <div className="mb-6 bg-white dark:bg-[#0F172A] rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold dark:text-white">Filters</span>
                <Sliders className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </div>
              <div className="flex gap-3 overflow-x-auto scrollbar-hide">
                {['Normal', 'Bright', 'Vivid', 'Warm', 'Cool', 'B&W'].map((filter) => (
                  <div key={filter} className="flex-shrink-0 text-center">
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-purple-400 to-pink-400 mb-1 cursor-pointer hover:ring-2 hover:ring-[#4F46E5]" />
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      {filter}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Caption */}
            <div className="bg-white dark:bg-[#0F172A] rounded-2xl p-4">
              <label className="block font-semibold mb-2 dark:text-white">
                Caption
              </label>
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Write a caption..."
                rows={4}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5] resize-none dark:text-white"
              />
              <div className="mt-3">
                <button className="text-[#4F46E5] text-sm font-medium hover:text-[#4338CA]">
                  + Tag People
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

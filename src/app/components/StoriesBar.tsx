import React, { useState } from 'react';
import { Story } from '../data/mockData';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface StoriesBarProps {
  stories: Story[];
}

export function StoriesBar({ stories }: StoriesBarProps) {
  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);

  const handleStoryClick = (index: number) => {
    setSelectedStoryIndex(index);
    setProgress(0);
  };

  const handleClose = () => {
    setSelectedStoryIndex(null);
    setProgress(0);
  };

  const handleNext = () => {
    if (selectedStoryIndex !== null && selectedStoryIndex < stories.length - 1) {
      setSelectedStoryIndex(selectedStoryIndex + 1);
      setProgress(0);
    } else {
      handleClose();
    }
  };

  const handlePrevious = () => {
    if (selectedStoryIndex !== null && selectedStoryIndex > 0) {
      setSelectedStoryIndex(selectedStoryIndex - 1);
      setProgress(0);
    }
  };

  React.useEffect(() => {
    if (selectedStoryIndex !== null) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            handleNext();
            return 0;
          }
          return prev + 2;
        });
      }, 60);

      return () => clearInterval(interval);
    }
  }, [selectedStoryIndex]);

  const currentStory = selectedStoryIndex !== null ? stories[selectedStoryIndex] : null;

  return (
    <>
      <div className="bg-white dark:bg-[#0F172A] border-b border-gray-200 dark:border-gray-800 px-4 py-4">
        <div className="flex gap-4 overflow-x-auto scrollbar-hide">
          {stories.map((story, index) => (
            <button
              key={story.id}
              onClick={() => handleStoryClick(index)}
              className="flex flex-col items-center gap-1 flex-shrink-0"
            >
              <div
                className={`w-16 h-16 rounded-full p-0.5 ${
                  story.isViewed
                    ? 'bg-gray-300 dark:bg-gray-600'
                    : 'bg-gradient-to-tr from-[#F43F5E] via-[#4F46E5] to-[#4F46E5]'
                }`}
              >
                <div className="w-full h-full rounded-full p-1 bg-white dark:bg-[#0F172A]">
                  <img
                    src={story.avatar}
                    alt={story.username}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>
              <span className="text-xs text-gray-700 dark:text-gray-300 max-w-[64px] truncate">
                {story.username}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Story Viewer Dialog */}
      <Dialog open={selectedStoryIndex !== null} onOpenChange={handleClose}>
        <DialogContent className="max-w-md h-[90vh] p-0 bg-black border-0" aria-describedby="story-description">
          <DialogTitle className="sr-only">
            {currentStory ? `${currentStory.username}'s story` : 'Story'}
          </DialogTitle>
          <DialogDescription id="story-description" className="sr-only">
            {currentStory ? `Viewing story from ${currentStory.username}` : 'Story viewer'}
          </DialogDescription>
          {currentStory && (
            <div className="relative w-full h-full flex flex-col">
              {/* Progress bars */}
              <div className="absolute top-0 left-0 right-0 z-10 flex gap-1 p-2">
                {stories.map((_, index) => (
                  <div
                    key={index}
                    className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden"
                  >
                    <div
                      className="h-full bg-white transition-all duration-100"
                      style={{
                        width:
                          index < selectedStoryIndex
                            ? '100%'
                            : index === selectedStoryIndex
                            ? `${progress}%`
                            : '0%',
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Header */}
              <div className="absolute top-4 left-0 right-0 z-10 px-4 pt-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={currentStory.avatar}
                    alt={currentStory.username}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-white"
                  />
                  <span className="text-white font-semibold">{currentStory.username}</span>
                  <span className="text-white/70 text-sm">2h ago</span>
                </div>
                <button
                  onClick={handleClose}
                  className="text-white hover:text-white/80 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Story Content */}
              <div className="flex-1 flex items-center justify-center relative">
                <img
                  src={currentStory.avatar}
                  alt="Story"
                  className="w-full h-full object-contain"
                />

                {/* Navigation */}
                {selectedStoryIndex > 0 && (
                  <button
                    onClick={handlePrevious}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                )}
                {selectedStoryIndex < stories.length - 1 && (
                  <button
                    onClick={handleNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                )}
              </div>

              {/* Reply Input */}
              <div className="absolute bottom-4 left-4 right-4">
                <input
                  type="text"
                  placeholder={`Reply to ${currentStory.username}...`}
                  className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/40"
                />
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
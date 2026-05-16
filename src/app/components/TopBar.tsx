import React from 'react';
import { MessageCircle } from 'lucide-react';

export function TopBar() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white dark:bg-[#0F172A] border-b border-gray-200 dark:border-gray-800 z-40">
      <div className="flex justify-between items-center h-14 px-4 max-w-lg mx-auto">
        <div className="text-2xl font-bold bg-gradient-to-r from-[#F43F5E] to-[#4F46E5] bg-clip-text text-transparent">
          Vibeify
        </div>
        <div className="flex items-center gap-4">
          <button
            className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            aria-label="Messages"
          >
            <MessageCircle className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
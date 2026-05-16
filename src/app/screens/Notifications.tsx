import React from 'react';
import { useAppContext } from '../context/AppContext';

export function Notifications() {
  const { notifications } = useAppContext();
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'like':
        return '❤️';
      case 'comment':
        return '💬';
      case 'follow':
        return '👤';
      default:
        return '🔔';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0f1e] pb-20">
      <div className="bg-white dark:bg-[#0F172A]">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
          >
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <img
                src={notification.avatar}
                alt={notification.username}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white dark:bg-[#0F172A] rounded-full flex items-center justify-center text-xs">
                {getNotificationIcon(notification.type)}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-sm dark:text-gray-300">
                <span className="font-semibold dark:text-white">
                  {notification.username}
                </span>{' '}
                {notification.text}
              </p>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {notification.timeAgo}
              </span>
            </div>

            {/* Post Image or Follow Button */}
            {notification.postImage ? (
              <img
                src={notification.postImage}
                alt="Post"
                className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
              />
            ) : notification.type === 'follow' ? (
              <button className="px-6 py-1.5 bg-[#4F46E5] text-white text-sm font-medium rounded-lg hover:bg-[#4338CA] transition-colors flex-shrink-0">
                Follow
              </button>
            ) : null}
          </div>
        ))}
      </div>

      {/* Empty state for older notifications */}
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          You're all caught up! 🎉
        </p>
      </div>
    </div>
  );
}

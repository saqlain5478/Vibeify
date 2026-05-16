import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, UserX } from 'lucide-react';
import { toast } from 'sonner';

interface BlockedUser {
  id: string;
  username: string;
  name: string;
  avatar: string;
}

export function BlockedAccounts() {
  const navigate = useNavigate();
  const [blockedUsers, setBlockedUsers] = useState<BlockedUser[]>([
    {
      id: '1',
      username: 'spam_account',
      name: 'Spam Account',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop',
    },
    {
      id: '2',
      username: 'fake_user',
      name: 'Fake User',
      avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&h=150&fit=crop',
    },
  ]);

  const handleUnblock = (userId: string, username: string) => {
    setBlockedUsers(blockedUsers.filter((user) => user.id !== userId));
    toast.success(`Unblocked @${username}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0f1e]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white dark:bg-[#0F172A] border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-4 px-4 py-3">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold dark:text-white">Blocked Accounts</h1>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {blockedUsers.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-20 h-20 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
              <UserX className="w-10 h-10 text-gray-400 dark:text-gray-600" />
            </div>
            <h2 className="text-lg font-semibold dark:text-white mb-2">
              No Blocked Accounts
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-sm">
              When you block someone, they won't be able to find your profile, posts or stories.
            </p>
          </div>
        ) : (
          <div className="bg-white dark:bg-[#0F172A] rounded-xl overflow-hidden">
            {blockedUsers.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800 last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-sm dark:text-white">
                      {user.username}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {user.name}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleUnblock(user.id, user.username)}
                  className="px-6 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-medium rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  Unblock
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Info Text */}
        <div className="mt-6 px-2">
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            Once you block someone, that person can no longer see things you post on your
            profile, tag you in posts, comments or stories, or message you.
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Vibeify won't notify them that you've blocked them.
          </p>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, ChevronRight, Lock, Eye, UserX, MessageSquare } from 'lucide-react';

export function PrivacySettings() {
  const navigate = useNavigate();
  const [privateAccount, setPrivateAccount] = useState(false);
  const [activityStatus, setActivityStatus] = useState(true);
  const [storySharing, setStorySharing] = useState(true);
  const [allowMessages, setAllowMessages] = useState('everyone');
  const [allowTagging, setAllowTagging] = useState('everyone');
  const [allowMentions, setAllowMentions] = useState('everyone');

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
          <h1 className="text-xl font-semibold dark:text-white">Privacy</h1>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Account Privacy */}
        <div className="bg-white dark:bg-[#0F172A] rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-3 mb-1">
              <Lock className="w-5 h-5 text-[#4F46E5]" />
              <h2 className="font-semibold dark:text-white">Account Privacy</h2>
            </div>
          </div>

          <div className="px-4 py-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="font-medium dark:text-white mb-1">Private Account</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  When your account is private, only people you approve can see your photos and
                  videos. Your existing followers won't be affected.
                </p>
              </div>
              <button
                onClick={() => setPrivateAccount(!privateAccount)}
                className={`ml-4 relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  privateAccount ? 'bg-[#4F46E5]' : 'bg-gray-300 dark:bg-gray-700'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    privateAccount ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Interactions */}
        <div className="bg-white dark:bg-[#0F172A] rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-3 mb-1">
              <MessageSquare className="w-5 h-5 text-[#4F46E5]" />
              <h2 className="font-semibold dark:text-white">Interactions</h2>
            </div>
          </div>

          <button
            onClick={() => navigate('/app/blocked-accounts')}
            className="w-full px-4 py-4 flex items-center justify-between border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <UserX className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <span className="dark:text-white">Blocked Accounts</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <div className="px-4 py-4 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium dark:text-white">Messages</p>
              <select
                value={allowMessages}
                onChange={(e) => setAllowMessages(e.target.value)}
                className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm dark:text-white border-none focus:ring-2 focus:ring-[#4F46E5]"
              >
                <option value="everyone">Everyone</option>
                <option value="following">People I Follow</option>
                <option value="off">Off</option>
              </select>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Control who can send you messages
            </p>
          </div>

          <div className="px-4 py-4 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium dark:text-white">Tags</p>
              <select
                value={allowTagging}
                onChange={(e) => setAllowTagging(e.target.value)}
                className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm dark:text-white border-none focus:ring-2 focus:ring-[#4F46E5]"
              >
                <option value="everyone">Everyone</option>
                <option value="following">People I Follow</option>
                <option value="off">Off</option>
              </select>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Control who can tag you in their posts
            </p>
          </div>

          <div className="px-4 py-4">
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium dark:text-white">Mentions</p>
              <select
                value={allowMentions}
                onChange={(e) => setAllowMentions(e.target.value)}
                className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm dark:text-white border-none focus:ring-2 focus:ring-[#4F46E5]"
              >
                <option value="everyone">Everyone</option>
                <option value="following">People I Follow</option>
                <option value="off">Off</option>
              </select>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Control who can mention you in their posts and stories
            </p>
          </div>
        </div>

        {/* Activity Status */}
        <div className="bg-white dark:bg-[#0F172A] rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-3 mb-1">
              <Eye className="w-5 h-5 text-[#4F46E5]" />
              <h2 className="font-semibold dark:text-white">Activity Status</h2>
            </div>
          </div>

          <div className="px-4 py-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="font-medium dark:text-white mb-1">Show Activity Status</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Allow people to see when you're active on Vibeify
                </p>
              </div>
              <button
                onClick={() => setActivityStatus(!activityStatus)}
                className={`ml-4 relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  activityStatus ? 'bg-[#4F46E5]' : 'bg-gray-300 dark:bg-gray-700'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    activityStatus ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="px-4 py-4 border-t border-gray-100 dark:border-gray-800">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="font-medium dark:text-white mb-1">Story Sharing</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Allow people to share your stories to their own stories
                </p>
              </div>
              <button
                onClick={() => setStorySharing(!storySharing)}
                className={`ml-4 relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  storySharing ? 'bg-[#4F46E5]' : 'bg-gray-300 dark:bg-gray-700'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    storySharing ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="px-2">
          <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
            These settings help you control your privacy and security on Vibeify. You can
            change them at any time.
          </p>
        </div>
      </div>
    </div>
  );
}
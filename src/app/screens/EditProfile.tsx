import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Camera, Save, User, Mail, Link as LinkIcon, MessageSquare, Globe, Bell, Lock, Moon, Sun, LogOut } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useAppContext } from '../context/AppContext';
import { Switch } from '../components/ui/switch';
import { toast } from 'sonner';

export function EditProfile() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { logout } = useAuth();
  const { currentUser, updateProfile } = useAppContext();
  
  const [formData, setFormData] = useState({
    name: currentUser.name,
    username: currentUser.username,
    bio: currentUser.bio,
    email: 'user@example.com',
    website: '',
  });

  const [notifications, setNotifications] = useState({
    likes: true,
    comments: true,
    follows: true,
    messages: true,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    updateProfile({
      name: formData.name,
      username: formData.username,
      bio: formData.bio,
    });
    toast.success('Profile updated successfully!');
    navigate('/app/profile');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0f1e] pb-20">
      {/* Header */}
      <div className="bg-white dark:bg-[#0F172A] border-b border-gray-200 dark:border-gray-800 sticky top-0 z-10">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => navigate('/app/profile')}
            className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-semibold dark:text-white">Edit Profile</h1>
          <button
            onClick={handleSave}
            className="text-[#4F46E5] hover:text-[#4338CA] font-semibold flex items-center gap-1"
          >
            <Save className="w-5 h-5" />
            Save
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Profile Photo Section */}
        <div className="bg-white dark:bg-[#0F172A] border-b border-gray-200 dark:border-gray-800 py-6">
          <div className="flex flex-col items-center">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover ring-4 ring-[#4F46E5]"
              />
              <button className="absolute bottom-0 right-0 bg-[#4F46E5] text-white p-2 rounded-full shadow-lg hover:bg-[#4338CA] transition-colors">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <button className="text-[#4F46E5] font-semibold mt-3 hover:text-[#4338CA]">
              Change Photo
            </button>
          </div>
        </div>

        {/* Basic Info Section */}
        <div className="bg-white dark:bg-[#0F172A] border-b border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-lg font-semibold dark:text-white mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-[#4F46E5]" />
            Basic Information
          </h2>
          
          <div className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F46E5] dark:text-white"
              />
            </div>

            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Username
              </label>
              <div className="flex items-center gap-2">
                <span className="text-gray-500 dark:text-gray-400">@</span>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="flex-1 px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F46E5] dark:text-white"
                />
              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Bio
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows={3}
                maxLength={150}
                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F46E5] dark:text-white resize-none"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-right">
                {formData.bio.length}/150
              </p>
            </div>
          </div>
        </div>

        {/* Contact Info Section */}
        <div className="bg-white dark:bg-[#0F172A] border-b border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-lg font-semibold dark:text-white mb-4 flex items-center gap-2">
            <Mail className="w-5 h-5 text-[#4F46E5]" />
            Contact Information
          </h2>
          
          <div className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F46E5] dark:text-white"
              />
            </div>

            {/* Website */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Website
              </label>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-gray-400" />
                <input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  placeholder="https://yourwebsite.com"
                  className="flex-1 px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F46E5] dark:text-white"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="bg-white dark:bg-[#0F172A] border-b border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-lg font-semibold dark:text-white mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#4F46E5]" />
            Notification Settings
          </h2>
          
          <div className="space-y-4">
            {/* Likes */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium dark:text-white">Likes</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Get notified when someone likes your post</p>
              </div>
              <Switch
                checked={notifications.likes}
                onCheckedChange={(checked) => setNotifications({ ...notifications, likes: checked })}
              />
            </div>

            {/* Comments */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium dark:text-white">Comments</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Get notified when someone comments on your post</p>
              </div>
              <Switch
                checked={notifications.comments}
                onCheckedChange={(checked) => setNotifications({ ...notifications, comments: checked })}
              />
            </div>

            {/* Follows */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium dark:text-white">Follows</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Get notified when someone follows you</p>
              </div>
              <Switch
                checked={notifications.follows}
                onCheckedChange={(checked) => setNotifications({ ...notifications, follows: checked })}
              />
            </div>

            {/* Messages */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium dark:text-white">Messages</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Get notified when you receive a message</p>
              </div>
              <Switch
                checked={notifications.messages}
                onCheckedChange={(checked) => setNotifications({ ...notifications, messages: checked })}
              />
            </div>
          </div>
        </div>

        {/* Appearance Section */}
        <div className="bg-white dark:bg-[#0F172A] border-b border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-lg font-semibold dark:text-white mb-4 flex items-center gap-2">
            <Moon className="w-5 h-5 text-[#4F46E5]" />
            Appearance
          </h2>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium dark:text-white">Dark Mode</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Toggle dark mode theme</p>
            </div>
            <button
              onClick={toggleTheme}
              className={`relative inline-flex h-12 w-24 items-center rounded-full transition-colors ${
                theme === 'dark' ? 'bg-[#4F46E5]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-10 w-10 transform rounded-full bg-white shadow-lg transition-transform flex items-center justify-center ${
                  theme === 'dark' ? 'translate-x-12' : 'translate-x-1'
                }`}
              >
                {theme === 'dark' ? (
                  <Moon className="w-5 h-5 text-[#4F46E5]" />
                ) : (
                  <Sun className="w-5 h-5 text-gray-600" />
                )}
              </span>
            </button>
          </div>
        </div>

        {/* Privacy & Security Section */}
        <div className="bg-white dark:bg-[#0F172A] border-b border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-lg font-semibold dark:text-white mb-4 flex items-center gap-2">
            <Lock className="w-5 h-5 text-[#4F46E5]" />
            Privacy & Security
          </h2>
          
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-3 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <p className="font-medium dark:text-white">Change Password</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Update your password</p>
            </button>

            <button 
              onClick={() => navigate('/app/privacy-settings')}
              className="w-full text-left px-4 py-3 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <p className="font-medium dark:text-white">Privacy Settings</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Manage who can see your content</p>
            </button>

            <button 
              onClick={() => navigate('/app/blocked-accounts')}
              className="w-full text-left px-4 py-3 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <p className="font-medium dark:text-white">Blocked Accounts</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">View and manage blocked users</p>
            </button>
          </div>
        </div>

        {/* Logout Button */}
        <div className="bg-white dark:bg-[#0F172A] p-6">
          <button
            onClick={logout}
            className="w-full py-3 px-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-semibold rounded-xl hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors flex items-center justify-center gap-2"
          >
            <LogOut className="w-5 h-5" />
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
}
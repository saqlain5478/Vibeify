import React from 'react';
import { Home, Search, PlusSquare, Heart, User } from 'lucide-react';
import { Link, useLocation } from 'react-router';

export function BottomNav() {
  const location = useLocation();

  const navItems = [
    { icon: Home, path: '/app', label: 'Home' },
    { icon: Search, path: '/app/explore', label: 'Explore' },
    { icon: PlusSquare, path: '/app/create', label: 'Create' },
    { icon: Heart, path: '/app/notifications', label: 'Notifications' },
    { icon: User, path: '/app/profile', label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-[#0F172A] border-t border-gray-200 dark:border-gray-800 z-50">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto px-4">
        {navItems.map(({ icon: Icon, path, label }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center justify-center flex-1 transition-colors ${
                isActive
                  ? 'text-[#4F46E5]'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Icon
                className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className="sr-only">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
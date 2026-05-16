import React from 'react';
import { Outlet } from 'react-router';
import { TopBar } from '../components/TopBar';
import { BottomNav } from '../components/BottomNav';
import { Toaster } from '../components/ui/sonner';

export function Layout() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0f1e]">
      <TopBar />
      <main className="pt-14 max-w-lg mx-auto">
        <Outlet />
      </main>
      <BottomNav />
      <Toaster />
    </div>
  );
}
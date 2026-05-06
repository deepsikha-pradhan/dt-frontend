import React from 'react';
import { Outlet } from 'react-router';
import { Sidebar } from '../components/Sidebar';
import { BottomNav } from '../components/BottomNav';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Moon, Sun } from 'lucide-react';

export const MainLayout: React.FC = () => {
  const { theme, toggleTheme } = useApp();

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col md:ml-64">
        {/* Mobile Header */}
        <header className="md:hidden bg-card border-b border-border px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
            DevTinder
          </h1>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={toggleTheme}
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </Button>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-hidden">
          <Outlet />
        </div>

        {/* Mobile Bottom Navigation */}
        <BottomNav />
      </main>
    </div>
  );
};

import React from 'react';
import { Link, useLocation } from 'react-router';
import { Flame, Compass, MessageCircle, Bell, Settings, Briefcase, Code, Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from './ui/button';

export const Sidebar: React.FC = () => {
  const location = useLocation();
  const { notifications, theme, toggleTheme } = useApp();
  
  const unreadCount = notifications.filter(n => !n.read).length;

  const navItems = [
    { icon: Flame, label: 'Swipe', path: '/' },
    { icon: Compass, label: 'Discover', path: '/discover' },
    { icon: MessageCircle, label: 'Matches', path: '/matches' },
    { icon: Briefcase, label: 'Projects', path: '/projects' },
    { icon: Bell, label: 'Notifications', path: '/notifications', badge: unreadCount },
    { icon: Settings, label: 'Settings', path: '/settings' }
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen bg-card border-r border-border fixed left-0 top-0">
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
            <Code className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
            DevTinder
          </h1>
        </div>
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
      </div>

      <nav className="flex-1 px-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition-all ${
                isActive 
                  ? 'bg-gradient-to-r from-purple-500/10 to-blue-500/10 text-purple-500' 
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
              {item.badge && item.badge > 0 && (
                <span className="ml-auto bg-gradient-to-r from-purple-500 to-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-purple-500/5 to-blue-500/5">
          <img 
            src="https://i.pravatar.cc/300?img=33" 
            alt="Profile" 
            className="w-10 h-10 rounded-full"
          />
          <div className="flex-1 min-w-0">
            <p className="font-medium truncate">Your Profile</p>
            <p className="text-sm text-muted-foreground truncate">Full Stack Dev</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
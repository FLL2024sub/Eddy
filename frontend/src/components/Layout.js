import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { Button } from './ui/button';
import { 
  Home, 
  Timer, 
  Calendar, 
  CheckSquare, 
  Settings,
  Moon,
  Sun,
  Brain,
  Target,
  FileText,
  BarChart3,
  User
} from 'lucide-react';

const Layout = ({ children }) => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/timers', icon: Timer, label: 'Timers' },
    { path: '/focus', icon: Brain, label: 'Focus' },
    { path: '/calendar', icon: Calendar, label: 'Calendar' },
    { path: '/tasks', icon: CheckSquare, label: 'Tasks' },
    { path: '/habits', icon: Target, label: 'Habits' },
    { path: '/notes', icon: FileText, label: 'Notes' },
    { path: '/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/profile', icon: User, label: 'Profile' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200">
              ProductivityHub
            </Link>
            <Button
              variant="ghost"
              size="icon" 
              onClick={toggleTheme}
              className="hover:bg-accent rounded-full"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>

          {/* Navigation */}
          <nav className="mt-6">
            <div className="flex flex-wrap gap-2">
              {navItems.map(({ path, icon: Icon, label }) => {
                const isActive = location.pathname === path;
                return (
                  <Link key={path} to={path}>
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      size="sm"
                      className={`flex items-center space-x-2 transition-all duration-200 rounded-full px-4 ${
                        isActive 
                          ? 'bg-primary text-primary-foreground shadow-lg scale-105' 
                          : 'hover:bg-accent hover:text-accent-foreground hover:scale-105'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="hidden sm:inline text-sm font-medium">{label}</span>
                    </Button>
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;
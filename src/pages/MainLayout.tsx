import React from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { MapPin, Users, Shield, User } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { UserRole } from '../types';
import { cn } from '../lib/utils';

export const MainLayout: React.FC = () => {
  const { currentUser } = useAuth();
  const location = useLocation();

  const navItems = [
    { to: '/map', icon: MapPin, label: 'Map' },
    { to: '/communities', icon: Users, label: 'Communities' },
    { to: '/profile', icon: User, label: 'Profile' },
  ];

  if (currentUser?.role === UserRole.Moderator) {
    navItems.splice(2, 0, {
      to: '/moderator',
      icon: Shield,
      label: 'Moderator',
    });
  }

  return (
    <div className="h-screen flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <nav className="hidden md:flex md:flex-col md:w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
        <div className="p-6">
          <h1 className="text-xl font-bold text-primary">Community Alert</h1>
        </div>
        <div className="flex-1 px-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors',
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                )
              }
            >
              <item.icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        <Outlet />
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 z-50">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={cn(
                  'flex flex-col items-center justify-center flex-1 h-full transition-colors',
                  isActive
                    ? 'text-primary'
                    : 'text-gray-500 dark:text-gray-400'
                )}
              >
                <item.icon className="h-6 w-6 mb-1" />
                <span className="text-xs font-medium">{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Add padding at bottom for mobile to avoid content being hidden by tab bar */}
      <div className="md:hidden h-16" />
    </div>
  );
};


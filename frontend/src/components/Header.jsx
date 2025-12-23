import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Header = () => {
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', path: '/', icon: 'LayoutDashboard' },
    { name: 'Goals', path: '/goals', icon: 'Target' },
    { name: 'Tasks', path: '/tasks', icon: 'CheckSquare' },
    { name: 'Credits', path: '/credits', icon: 'CreditCard' },
    { name: 'Profile', path: '/profile', icon: 'User' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white/20 backdrop-blur-md border-b border-white/30 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Icons.Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-800">GoalTracker</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => {
              const IconComponent = Icons?.[item.icon] || Icons.HelpCircle;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                    isActive(item.path)
                      ? 'bg-white/40 text-purple-600 shadow-sm'
                      : 'text-gray-600 hover:bg-white/20 hover:text-gray-800'
                  }`}
                >
                  {IconComponent && <IconComponent size={18} />}
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 rounded-lg hover:bg-white/20">
            <Icons.Menu size={24} className="text-gray-600" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
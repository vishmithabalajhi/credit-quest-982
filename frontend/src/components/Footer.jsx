import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { name: 'Twitter', icon: 'Twitter', href: '#' },
    { name: 'GitHub', icon: 'Github', href: '#' },
    { name: 'LinkedIn', icon: 'Linkedin', href: '#' }
  ];

  return (
    <footer className="bg-white/20 backdrop-blur-md border-t border-white/30 mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Icons.Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-800">GoalTracker</span>
            </Link>
            <p className="text-gray-600 max-w-md">
              Achieve your goals with our intuitive tracking platform. Stay motivated, organized, and on track.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/goals" className="text-gray-600 hover:text-purple-600 transition-colors">Goals</Link>
              </li>
              <li>
                <Link to="/tasks" className="text-gray-600 hover:text-purple-600 transition-colors">Tasks</Link>
              </li>
              <li>
                <Link to="/credits" className="text-gray-600 hover:text-purple-600 transition-colors">Credits</Link>
              </li>
              <li>
                <Link to="/profile" className="text-gray-600 hover:text-purple-600 transition-colors">Profile</Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Connect</h3>
            <div className="flex space-x-3">
              {socialLinks.map((social) => {
                const IconComponent = Icons?.[social.icon] || Icons.HelpCircle;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-white/40 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/60 transition-colors"
                    aria-label={social.name}
                  >
                    {IconComponent && <IconComponent size={20} className="text-gray-700" />}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-white/30 mt-8 pt-8 text-center">
          <p className="text-gray-600">
            © 2024 GoalTracker. All rights reserved. Built with passion for achievers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const CreditReward = ({ credits, onClose }) => {
  const [animatedCredits, setAnimatedCredits] = useState(0);

  useEffect(() => {
    // Animate the credit count
    let start = 0;
    const duration = 1000;
    const increment = credits / (duration / 16); // 60fps
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= credits) {
        setAnimatedCredits(credits);
        clearInterval(timer);
      } else {
        setAnimatedCredits(Math.floor(start));
      }
    }, 16);

    // Auto close after 3 seconds
    const closeTimer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => {
      clearInterval(timer);
      clearTimeout(closeTimer);
    };
  }, [credits, onClose]);

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
      <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-6 shadow-2xl border border-yellow-300 max-w-sm">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center animate-bounce">
            <Icons.Coin className="w-8 h-8 text-yellow-600" />
          </div>
          
          <div className="flex-1">
            <h3 className="text-white font-bold text-lg mb-1">Credits Earned!</h3>
            <p className="text-white/90 text-sm mb-2">Great job completing the task!</p>
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-white">+{animatedCredits}</span>
              <span className="text-white/80 text-sm">credits</span>
            </div>
          </div>
        </div>
        
        {/* Sparkle effects */}
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center animate-ping">
          <Icons.Sparkles className="w-4 h-4 text-yellow-500" />
        </div>
        <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-white rounded-full flex items-center justify-center animate-pulse">
          <Icons.Star className="w-2 h-2 text-orange-500" />
        </div>
      </div>
    </div>
  );
};

export default CreditReward;
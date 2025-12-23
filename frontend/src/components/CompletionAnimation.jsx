import React, { useEffect, useState } from 'react';
import * as Icons from 'lucide-react';

const CompletionAnimation = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate random particles
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 1000,
      duration: 1000 + Math.random() * 1000
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
      {/* Main celebration circle */}
      <div className="relative">
        <div className="w-32 h-32 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center animate-pulse">
          <Icons.Check className="w-16 h-16 text-white animate-bounce" />
        </div>
        
        {/* Animated particles */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-ping"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDelay: `${particle.delay}ms`,
              animationDuration: `${particle.duration}ms`
            }}
          />
        ))}
        
        {/* Confetti effect */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-6xl animate-bounce">🎉</div>
        </div>
        
        {/* Success message */}
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
          <div className="bg-white/90 backdrop-blur-sm px-6 py-2 rounded-full shadow-lg">
            <p className="text-lg font-semibold text-gray-800">Task Completed!</p>
          </div>
        </div>
      </div>
      
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
    </div>
  );
};

export default CompletionAnimation;
import React from 'react';

const ProgressRing = ({ progress, size = 120, strokeWidth = 8, color = 'purple' }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const colorMap = {
    purple: { primary: '#8B5CF6', secondary: '#EC4899' },
    blue: { primary: '#3B82F6', secondary: '#06B6D4' },
    green: { primary: '#10B981', secondary: '#34D399' },
    orange: { primary: '#F59E0B', secondary: '#F97316' }
  };

  const selectedColor = colorMap[color] || colorMap.purple;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        className="transform -rotate-90"
        width={size}
        height={size}
      >
        <defs>
          <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={selectedColor.primary} />
            <stop offset="100%" stopColor={selectedColor.secondary} />
          </linearGradient>
        </defs>
        
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E5E7EB"
          strokeWidth={strokeWidth}
          fill="none"
        />
        
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={`url(#gradient-${color})`}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
        />
      </svg>
      
      {/* Center text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-800">{progress}%</p>
          <p className="text-xs text-gray-600">Complete</p>
        </div>
      </div>
    </div>
  );
};

export default ProgressRing;
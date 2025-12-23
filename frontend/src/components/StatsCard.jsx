import React from 'react';
import * as Icons from 'lucide-react';

const StatsCard = ({ title, value, total, icon, color }) => {
  const IconComponent = Icons?.[icon] || Icons.HelpCircle;
  
  return (
    <div className="bg-white/30 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center shadow-lg`}>
          {IconComponent && <IconComponent size={24} className="text-white" />}
        </div>
        {total && (
          <span className="text-sm text-gray-500 bg-white/40 px-2 py-1 rounded-full">
            {value}/{total}
          </span>
        )}
      </div>
      <h3 className="text-gray-600 text-sm font-medium mb-1">{title}</h3>
      <p className="text-3xl font-bold text-gray-800">{value}</p>
    </div>
  );
};

export default StatsCard;
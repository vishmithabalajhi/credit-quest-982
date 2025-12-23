import React from 'react';
import * as Icons from 'lucide-react';

const QuickActions = ({ actions }) => {
  return (
    <div className="bg-white/30 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
      
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => {
          const IconComponent = Icons?.[action.icon] || Icons.HelpCircle;
          return (
            <button
              key={action.id}
              className={`p-4 rounded-xl ${action.color} text-white hover:shadow-lg transform hover:scale-105 transition-all duration-200`}
            >
              <div className="flex flex-col items-center space-y-2">
                {IconComponent && <IconComponent size={24} />}
                <span className="text-xs font-medium text-center">{action.title}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions;
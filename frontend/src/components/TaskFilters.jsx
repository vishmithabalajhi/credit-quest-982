import React from 'react';
import * as Icons from 'lucide-react';

const TaskFilters = ({ currentFilter, onFilterChange }) => {
  const filters = [
    { id: 'all', name: 'All Tasks', icon: 'Layers', count: null },
    { id: 'pending', name: 'Pending', icon: 'Circle', count: null },
    { id: 'in-progress', name: 'In Progress', icon: 'Clock', count: null },
    { id: 'completed', name: 'Completed', icon: 'CheckCircle', count: null },
    { id: 'work', name: 'Work', icon: 'Briefcase', count: null },
    { id: 'personal', name: 'Personal', icon: 'User', count: null },
    { id: 'health', name: 'Health', icon: 'Heart', count: null },
    { id: 'learning', name: 'Learning', icon: 'BookOpen', count: null }
  ];

  return (
    <div className="bg-white/30 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Filter Tasks</h3>
      
      <div className="space-y-2">
        {filters.map((filter) => {
          const IconComponent = Icons?.[filter.icon] || Icons.HelpCircle;
          const isSelected = currentFilter === filter.id;
          
          return (
            <button
              key={filter.id}
              onClick={() => onFilterChange(filter.id)}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                isSelected
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white/40 text-gray-700 hover:bg-white/60'
              }`}
            >
              <div className="flex items-center space-x-3">
                {IconComponent && <IconComponent size={18} />}
                <span className="font-medium">{filter.name}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TaskFilters;
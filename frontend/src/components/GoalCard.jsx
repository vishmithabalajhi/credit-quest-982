import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import ProgressRing from './ProgressRing';

const GoalCard = ({ goal }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category) => {
    const iconMap = {
      learning: 'BookOpen',
      health: 'Heart',
      finance: 'DollarSign',
      travel: 'Plane'
    };
    return iconMap[category] || 'Target';
  };

  const CategoryIcon = Icons?.[getCategoryIcon(goal.category)] || Icons.HelpCircle;
  const daysLeft = Math.ceil((new Date(goal.targetDate) - new Date()) / (1000 * 60 * 60 * 24));

  return (
    <div className="bg-white/30 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            {CategoryIcon && <CategoryIcon size={20} className="text-white" />}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">{goal.title}</h3>
            <p className="text-sm text-gray-600">{goal.description}</p>
          </div>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <Icons.MoreVertical size={20} />
        </button>
      </div>

      {/* Progress Section */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Progress</span>
          <span className="text-sm font-semibold text-gray-800">{goal.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${goal.progress}%` }}
          ></div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-800">{goal.completedMilestones}</p>
          <p className="text-xs text-gray-600">Completed</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-800">{goal.milestones}</p>
          <p className="text-xs text-gray-600">Total Milestones</p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Icons.Calendar size={16} className="text-gray-500" />
          <span className="text-sm text-gray-600">
            {daysLeft > 0 ? `${daysLeft} days left` : 'Overdue'}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(goal.priority)}`}>
            {goal.priority}
          </span>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-purple-600 hover:text-purple-700"
          >
            <Icons.ChevronDown
              size={20}
              className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-white/30">
          <div className="flex space-x-2">
            <button className="flex-1 bg-purple-100 text-purple-700 py-2 px-3 rounded-lg text-sm font-medium hover:bg-purple-200 transition-colors">
              Edit Goal
            </button>
            <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-3 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
              View Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GoalCard;
import React from 'react';
import * as Icons from 'lucide-react';

const GoalProgress = ({ goals }) => {
  const totalGoals = goals.length;
  const completedGoals = goals.filter(g => g.progress >= 100).length;
  const inProgressGoals = goals.filter(g => g.progress > 0 && g.progress < 100).length;
  const notStartedGoals = goals.filter(g => g.progress === 0).length;
  const averageProgress = totalGoals > 0 ? Math.round(goals.reduce((acc, g) => acc + g.progress, 0) / totalGoals) : 0;

  const stats = [
    {
      label: 'Completed',
      value: completedGoals,
      icon: 'CheckCircle',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      label: 'In Progress',
      value: inProgressGoals,
      icon: 'Clock',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      label: 'Not Started',
      value: notStartedGoals,
      icon: 'Circle',
      color: 'text-gray-600',
      bgColor: 'bg-gray-100'
    },
    {
      label: 'Avg Progress',
      value: `${averageProgress}%`,
      icon: 'TrendingUp',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  return (
    <div className="bg-white/30 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Goal Progress Overview</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const IconComponent = Icons?.[stat.icon] || Icons.HelpCircle;
          return (
            <div key={index} className={`${stat.bgColor} rounded-xl p-4 text-center`}>
              <div className="flex items-center justify-center mb-2">
                {IconComponent && <IconComponent size={24} className={stat.color} />}
              </div>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Overall Progress</span>
          <span className="text-sm font-semibold text-purple-600">{averageProgress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${averageProgress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default GoalProgress;
import React from 'react';
import * as Icons from 'lucide-react';

const RecentTasks = ({ tasks }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return 'CheckCircle';
      case 'in-progress': return 'Clock';
      case 'pending': return 'AlertCircle';
      default: return 'Circle';
    }
  };

  return (
    <div className="bg-white/30 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Recent Tasks</h2>
        <button className="text-purple-600 hover:text-purple-700 font-medium text-sm">
          View All
        </button>
      </div>
      
      <div className="space-y-4">
        {tasks.map((task) => {
          const StatusIcon = Icons?.[getStatusIcon(task.status)] || Icons.HelpCircle;
          return (
            <div key={task.id} className="flex items-center space-x-4 p-4 bg-white/40 rounded-xl hover:bg-white/50 transition-colors">
              <div className="flex-shrink-0">
                {StatusIcon && <StatusIcon size={20} className="text-gray-600" />}
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-gray-800 font-medium truncate">{task.title}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(task.status)}`}>
                    {task.status.replace('-', ' ')}
                  </span>
                  <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`}></div>
                </div>
              </div>
              
              <button className="text-gray-400 hover:text-gray-600">
                <Icons.MoreVertical size={20} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentTasks;
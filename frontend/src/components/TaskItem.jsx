import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const TaskItem = ({ task, onComplete, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return 'CheckCircle';
      case 'in-progress': return 'Clock';
      case 'pending': return 'Circle';
      default: return 'Circle';
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      work: 'bg-blue-500',
      health: 'bg-green-500',
      learning: 'bg-purple-500',
      personal: 'bg-orange-500'
    };
    return colors[category] || 'bg-gray-500';
  };

  const StatusIcon = Icons?.[getStatusIcon(task.status)] || Icons.HelpCircle;

  const handleSaveEdit = () => {
    if (editedTitle.trim() !== task.title) {
      onUpdate(task.id, { title: editedTitle.trim() });
    }
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditedTitle(task.title);
    setIsEditing(false);
  };

  const daysUntilDue = Math.ceil((new Date(task.dueDate) - new Date()) / (1000 * 60 * 60 * 24));

  return (
    <div className={`bg-white/40 backdrop-blur-sm rounded-xl p-4 border border-white/30 transition-all duration-300 ${
      task.completed ? 'opacity-75' : 'hover:bg-white/60'
    }`}>
      <div className="flex items-start space-x-4">
        {/* Checkbox */}
        <button
          onClick={() => !task.completed && onComplete(task.id)}
          disabled={task.completed}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
            task.completed
              ? 'bg-green-500 border-green-500'
              : 'border-gray-300 hover:border-purple-500 hover:bg-purple-50'
          }`}
        >
          {task.completed && <Icons.Check size={16} className="text-white" />}
        </button>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-2">
              <input
                type="text"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                className="w-full px-3 py-1 bg-white/70 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                autoFocus
              />
              <div className="flex space-x-2">
                <button
                  onClick={handleSaveEdit}
                  className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600 transition-colors"
                >
                  Save
                </button>
                <button
                  onClick={handleCancelEdit}
                  className="px-3 py-1 bg-gray-300 text-gray-700 rounded text-sm hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <h3 className={`font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                  {task.title}
                </h3>
                <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityColor(task.priority)}`}>
                  {task.priority}
                </span>
                <div className={`w-2 h-2 rounded-full ${getCategoryColor(task.category)}`}></div>
              </div>
              <p className="text-sm text-gray-600 mb-2">{task.description}</p>
              <div className="flex items-center space-x-4 text-xs text-gray-500">
                <div className="flex items-center space-x-1">
                  <Icons.Coin size={14} />
                  <span>{task.credits} credits</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icons.Calendar size={14} />
                  <span className={daysUntilDue < 0 ? 'text-red-600' : ''}>
                    {daysUntilDue >= 0 ? `${daysUntilDue} days left` : `${Math.abs(daysUntilDue)} days overdue`}
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  {StatusIcon && <StatusIcon size={14} />}
                  <span>{task.status.replace('-', ' ')}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        {!task.completed && !isEditing && (
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onUpdate(task.id, { 
                status: task.status === 'in-progress' ? 'pending' : 'in-progress' 
              })}
              className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
              title="Toggle status"
            >
              {task.status === 'in-progress' ? <Icons.Pause size={16} /> : <Icons.Play size={16} />}
            </button>
            <button
              onClick={() => setIsEditing(true)}
              className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
              title="Edit task"
            >
              <Icons.Edit2 size={16} />
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="p-1 text-gray-400 hover:text-red-600 transition-colors"
              title="Delete task"
            >
              <Icons.Trash2 size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskItem;
import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TaskItem from '../components/TaskItem';
import AddTaskForm from '../components/AddTaskForm';
import TaskFilters from '../components/TaskFilters';
import CompletionAnimation from '../components/CompletionAnimation';
import CreditReward from '../components/CreditReward';

const Tasks = () => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Complete React project setup',
      description: 'Initialize the project with Vite and configure Tailwind',
      status: 'pending',
      priority: 'high',
      category: 'work',
      credits: 50,
      dueDate: '2024-01-20',
      completed: false
    },
    {
      id: 2,
      title: 'Morning workout routine',
      description: '30 minutes cardio and strength training',
      status: 'in-progress',
      priority: 'medium',
      category: 'health',
      credits: 30,
      dueDate: '2024-01-19',
      completed: false
    },
    {
      id: 3,
      title: 'Read 2 chapters of book',
      description: 'Continue reading "Atomic Habits"',
      status: 'completed',
      priority: 'low',
      category: 'learning',
      credits: 20,
      dueDate: '2024-01-18',
      completed: true,
      completedAt: '2024-01-18T10:30:00'
    },
    {
      id: 4,
      title: 'Grocery shopping',
      description: 'Buy vegetables and fruits for the week',
      status: 'pending',
      priority: 'medium',
      category: 'personal',
      credits: 15,
      dueDate: '2024-01-19',
      completed: false
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [showAnimation, setShowAnimation] = useState(false);
  const [showCreditReward, setShowCreditReward] = useState(false);
  const [earnedCredits, setEarnedCredits] = useState(0);
  const [totalCredits, setTotalCredits] = useState(115);

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed && task.status === 'pending';
    if (filter === 'in-progress') return !task.completed && task.status === 'in-progress';
    return task.category === filter;
  });

  const handleTaskComplete = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (task && !task.completed) {
      setTasks(prev => prev.map(t => 
        t.id === taskId 
          ? { ...t, completed: true, status: 'completed', completedAt: new Date().toISOString() }
          : t
      ));
      
      setEarnedCredits(task.credits);
      setTotalCredits(prev => prev + task.credits);
      setShowAnimation(true);
      setShowCreditReward(true);
      
      setTimeout(() => {
        setShowAnimation(false);
      }, 2000);
      
      setTimeout(() => {
        setShowCreditReward(false);
      }, 3000);
    }
  };

  const handleAddTask = (newTask) => {
    const task = {
      ...newTask,
      id: Date.now(),
      completed: false,
      status: 'pending'
    };
    setTasks(prev => [task, ...prev]);
  };

  const handleTaskUpdate = (taskId, updates) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, ...updates } : t
    ));
  };

  const handleTaskDelete = (taskId) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const taskStats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed && t.status === 'pending').length,
    inProgress: tasks.filter(t => !t.completed && t.status === 'in-progress').length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Your Tasks</h1>
            <p className="text-gray-600">Complete tasks to earn credits and achieve your goals!</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center space-x-4">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-xl">
              <div className="flex items-center space-x-2">
                <Icons.Coin size={20} />
                <span className="font-semibold">{totalCredits} Credits</span>
              </div>
            </div>
          </div>
        </div>

        {/* Task Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/30 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-gray-800">{taskStats.total}</p>
                <p className="text-sm text-gray-600">Total Tasks</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Icons.ListTodo className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/30 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-green-600">{taskStats.completed}</p>
                <p className="text-sm text-gray-600">Completed</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Icons.CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/30 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-orange-600">{taskStats.inProgress}</p>
                <p className="text-sm text-gray-600">In Progress</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Icons.Clock className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/30 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-purple-600">{taskStats.pending}</p>
                <p className="text-sm text-gray-600">Pending</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Icons.Circle className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Add Task & Filters */}
          <div className="lg:col-span-1 space-y-6">
            <AddTaskForm onAddTask={handleAddTask} />
            <TaskFilters currentFilter={filter} onFilterChange={setFilter} />
          </div>

          {/* Right Column - Task List */}
          <div className="lg:col-span-2">
            <div className="bg-white/30 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-gray-800">
                  {filter === 'all' ? 'All Tasks' : `${filter.charAt(0).toUpperCase() + filter.slice(1)} Tasks`}
                </h2>
                <span className="text-sm text-gray-600">{filteredTasks.length} tasks</span>
              </div>

              {filteredTasks.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-white/40 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icons.ClipboardList size={32} className="text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">No tasks found</h3>
                  <p className="text-gray-600 mb-4">
                    {filter === 'all' 
                      ? 'Create your first task to get started!' 
                      : `No tasks in the ${filter} category.`}
                  </p>
                  <button
                    onClick={() => setFilter('all')}
                    className="text-purple-600 hover:text-purple-700 font-medium"
                  >
                    View all tasks
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredTasks.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      onComplete={handleTaskComplete}
                      onUpdate={handleTaskUpdate}
                      onDelete={handleTaskDelete}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Completion Animation */}
      {showAnimation && <CompletionAnimation />}

      {/* Credit Reward Popup */}
      {showCreditReward && (
        <CreditReward 
          credits={earnedCredits}
          onClose={() => setShowCreditReward(false)}
        />
      )}
    </div>
  );
};

export default Tasks;
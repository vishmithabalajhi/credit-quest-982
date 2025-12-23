import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GoalCard from '../components/GoalCard';
import CreateGoalModal from '../components/CreateGoalModal';
import GoalProgress from '../components/GoalProgress';
import CategoryFilter from '../components/CategoryFilter';

const Goals = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Mock data for demonstration
  const goalsData = [
    {
      id: 1,
      title: 'Learn React Development',
      description: 'Master React.js and build modern web applications',
      category: 'learning',
      progress: 75,
      targetDate: '2024-06-30',
      milestones: 8,
      completedMilestones: 6,
      priority: 'high'
    },
    {
      id: 2,
      title: 'Fitness Journey',
      description: 'Achieve optimal health and fitness level',
      category: 'health',
      progress: 45,
      targetDate: '2024-08-15',
      milestones: 12,
      completedMilestones: 5,
      priority: 'medium'
    },
    {
      id: 3,
      title: 'Financial Freedom',
      description: 'Save $10,000 emergency fund',
      category: 'finance',
      progress: 60,
      targetDate: '2024-12-31',
      milestones: 10,
      completedMilestones: 6,
      priority: 'high'
    },
    {
      id: 4,
      title: 'Travel Adventures',
      description: 'Visit 5 new countries this year',
      category: 'travel',
      progress: 20,
      targetDate: '2024-10-20',
      milestones: 5,
      completedMilestones: 1,
      priority: 'low'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Goals', icon: 'Layers', count: goalsData.length },
    { id: 'learning', name: 'Learning', icon: 'BookOpen', count: 1 },
    { id: 'health', name: 'Health', icon: 'Heart', count: 1 },
    { id: 'finance', name: 'Finance', icon: 'DollarSign', count: 1 },
    { id: 'travel', name: 'Travel', icon: 'Plane', count: 1 }
  ];

  const filteredGoals = selectedCategory === 'all' 
    ? goalsData 
    : goalsData.filter(goal => goal.category === selectedCategory);

  const handleCreateGoal = (goalData) => {
    // TODO: Connect to backend API
    console.log('Creating new goal:', goalData);
    setShowCreateModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Your Goals</h1>
            <p className="text-gray-600">Track and achieve your long-term objectives</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="mt-4 md:mt-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
          >
            <Icons.Plus size={20} />
            <span>Create New Goal</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar - Category Filter */}
          <div className="lg:col-span-1">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
            
            {/* Goal Statistics */}
            <div className="mt-6 bg-white/30 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Goal Statistics</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Goals</span>
                  <span className="font-semibold text-gray-800">{goalsData.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">In Progress</span>
                  <span className="font-semibold text-blue-600">3</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Completed</span>
                  <span className="font-semibold text-green-600">1</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Average Progress</span>
                  <span className="font-semibold text-purple-600">
                    {Math.round(goalsData.reduce((acc, goal) => acc + goal.progress, 0) / goalsData.length)}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Goal Progress Overview */}
            <div className="mb-8">
              <GoalProgress goals={filteredGoals} />
            </div>

            {/* Goals Grid */}
            {filteredGoals.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-white/40 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icons.Target size={32} className="text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No goals found</h3>
                <p className="text-gray-600 mb-4">
                  {selectedCategory === 'all' 
                    ? 'Create your first goal to get started!' 
                    : `No goals in the ${categories.find(c => c.id === selectedCategory)?.name} category.`}
                </p>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all"
                >
                  Create Goal
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredGoals.map((goal) => (
                  <GoalCard key={goal.id} goal={goal} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />

      {/* Create Goal Modal */}
      {showCreateModal && (
        <CreateGoalModal
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateGoal}
          categories={categories.filter(c => c.id !== 'all')}
        />
      )}
    </div>
  );
};

export default Goals;
import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatsCard from '../components/StatsCard';
import RecentTasks from '../components/RecentTasks';
import CreditBalance from '../components/CreditBalance';
import QuickActions from '../components/QuickActions';
import ProgressRing from '../components/ProgressRing';

const Dashboard = () => {
  // Mock data for demonstration
  const dashboardData = {
    goals: {
      current: 3,
      total: 5,
      progress: 60
    },
    tasks: {
      completed: 12,
      pending: 8,
      inProgress: 4
    },
    credits: 2450,
    recentTasks: [
      { id: 1, title: 'Complete project proposal', status: 'completed', priority: 'high' },
      { id: 2, title: 'Review design mockups', status: 'in-progress', priority: 'medium' },
      { id: 3, title: 'Update documentation', status: 'pending', priority: 'low' },
      { id: 4, title: 'Team meeting preparation', status: 'pending', priority: 'high' }
    ]
  };

  const quickActions = [
    { id: 1, title: 'Add New Goal', icon: 'Target', color: 'bg-gradient-to-r from-purple-500 to-pink-500' },
    { id: 2, title: 'Create Task', icon: 'PlusCircle', color: 'bg-gradient-to-r from-blue-500 to-cyan-500' },
    { id: 3, title: 'View Reports', icon: 'BarChart3', color: 'bg-gradient-to-r from-green-500 to-emerald-500' },
    { id: 4, title: 'Team Collaboration', icon: 'Users', color: 'bg-gradient-to-r from-orange-500 to-red-500' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Welcome back!</h1>
          <p className="text-gray-600">Here's what's happening with your goals today.</p>
        </div>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Active Goals"
            value={dashboardData.goals.current}
            total={dashboardData.goals.total}
            icon="Target"
            color="from-purple-500 to-pink-500"
          />
          <StatsCard
            title="Tasks Completed"
            value={dashboardData.tasks.completed}
            icon="CheckCircle"
            color="from-green-500 to-emerald-500"
          />
          <StatsCard
            title="In Progress"
            value={dashboardData.tasks.inProgress}
            icon="Clock"
            color="from-blue-500 to-cyan-500"
          />
          <StatsCard
            title="Pending Tasks"
            value={dashboardData.tasks.pending}
            icon="AlertCircle"
            color="from-orange-500 to-red-500"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Progress Section */}
            <div className="bg-white/30 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">Goal Progress</h2>
              <div className="flex items-center justify-center">
                <ProgressRing
                  progress={dashboardData.goals.progress}
                  size={200}
                  strokeWidth={12}
                  color="purple"
                />
              </div>
              <p className="text-center mt-4 text-gray-600">
                You're {dashboardData.goals.progress}% towards completing your monthly goals!
              </p>
            </div>

            {/* Recent Tasks */}
            <RecentTasks tasks={dashboardData.recentTasks} />
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Credit Balance */}
            <CreditBalance balance={dashboardData.credits} />

            {/* Quick Actions */}
            <QuickActions actions={quickActions} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
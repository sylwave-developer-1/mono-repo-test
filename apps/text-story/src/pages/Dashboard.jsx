import React from 'react';
import { motion } from 'framer-motion';
import { Video, Plus, Clock, TrendingUp } from 'lucide-react';
import { Button, Card } from '@imagination/common';

const Dashboard = () => {
  const recentVideos = [
    {
      id: 1,
      title: "My First AI Video",
      status: "Completed",
      duration: "2:30",
      createdAt: "2 hours ago",
      thumbnail: "/api/placeholder/300/200"
    },
    {
      id: 2,
      title: "Story About Success",
      status: "Processing",
      duration: "1:45",
      createdAt: "5 hours ago",
      thumbnail: "/api/placeholder/300/200"
    }
  ];

  const stats = [
    { label: "Total Videos", value: "24", icon: Video, color: "text-blue-500" },
    { label: "This Month", value: "8", icon: TrendingUp, color: "text-green-500" },
    { label: "In Progress", value: "2", icon: Clock, color: "text-orange-500" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">Manage your AI-generated videos</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6">
                <div className="flex items-center">
                  <div className={`p-3 rounded-lg bg-gray-100 ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Button
              iconName="Plus"
              variant="primary"
              gradient
              className="p-6 h-auto flex-col items-start text-left"
            >
              <div className="flex items-center w-full">
                <Plus className="h-6 w-6 mr-3" />
                <div>
                  <h3 className="font-semibold">Create New Video</h3>
                  <p className="text-sm opacity-90">Start with text story</p>
                </div>
              </div>
            </Button>

            <Button
              iconName="Video"
              variant="outline"
              className="p-6 h-auto flex-col items-start text-left"
            >
              <div className="flex items-center w-full">
                <Video className="h-6 w-6 mr-3 text-gray-600" />
                <div>
                  <h3 className="font-semibold text-gray-900">Browse Templates</h3>
                  <p className="text-sm text-gray-600">Choose from pre-made styles</p>
                </div>
              </div>
            </Button>

            <Button
              iconName="TrendingUp"
              variant="outline"
              className="p-6 h-auto flex-col items-start text-left"
            >
              <div className="flex items-center w-full">
                <TrendingUp className="h-6 w-6 mr-3 text-gray-600" />
                <div>
                  <h3 className="font-semibold text-gray-900">View Analytics</h3>
                  <p className="text-sm text-gray-600">Track video performance</p>
                </div>
              </div>
            </Button>
          </div>
        </div>

        {/* Recent Videos */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Videos</h2>
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            {recentVideos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                      <Video className="h-6 w-6 text-gray-400" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{video.title}</h3>
                      <p className="text-sm text-gray-600">
                        {video.duration} • {video.createdAt}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      video.status === 'Completed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-orange-100 text-orange-800'
                    }`}>
                      {video.status}
                    </span>
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      View
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

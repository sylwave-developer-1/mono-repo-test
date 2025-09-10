import React from 'react';
import { motion } from 'framer-motion';
import { Video, Play, Star, CheckCircle, Users, TrendingUp, Globe } from 'lucide-react';

export default function HomeFallback() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center text-blue-600 px-6 py-3 rounded-full text-sm font-semibold mb-8 border border-blue-200 bg-blue-50"
            >
              <Video className="h-4 w-4 mr-2" />
              AI-Powered Text to Video
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-7xl font-bold mb-8"
            >
              <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
                Transform Your Stories
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                Into Stunning Videos
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed font-light"
            >
              Convert your text stories into engaging videos with AI-powered narration, visualization, and effects. Perfect for YouTube Shorts, Instagram, LinkedIn, and more.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
            >
              <button className="group text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl flex items-center bg-gradient-to-r from-blue-500 to-purple-600">
                Start Creating Free
                <Play className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              <button className="group border-2 border-gray-300 text-gray-700 px-10 py-5 rounded-2xl font-bold text-lg hover:border-gray-400 hover:text-gray-800 hover:bg-gray-50 transition-all duration-300 transform hover:-translate-y-1">
                Watch Demo
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trusted by Content Creators Worldwide
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2 text-blue-500">
                50K+
              </div>
              <div className="text-lg text-gray-600 font-medium">
                Videos Created
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2 text-blue-500">
                10K+
              </div>
              <div className="text-lg text-gray-600 font-medium">
                Active Creators
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2 text-blue-500">
                99%
              </div>
              <div className="text-lg text-gray-600 font-medium">
                Satisfaction Rate
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Everything You Need to Create Amazing Videos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              AI-powered platform that transforms your text into professional videos
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow duration-300">
              <div className="h-16 w-16 rounded-full mx-auto mb-4 flex items-center justify-center bg-blue-50">
                <Video className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                AI Narration
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Natural-sounding voice synthesis with multiple languages and accents
              </p>
            </div>
            
            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow duration-300">
              <div className="h-16 w-16 rounded-full mx-auto mb-4 flex items-center justify-center bg-purple-50">
                <Globe className="h-8 w-8 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Smart Visualization
              </h3>
              <p className="text-gray-600 leading-relaxed">
                AI generates relevant visuals, animations, and effects for your story
              </p>
            </div>
            
            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow duration-300">
              <div className="h-16 w-16 rounded-full mx-auto mb-4 flex items-center justify-center bg-green-50">
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Multi-Platform Ready
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Export in formats optimized for YouTube, Instagram, LinkedIn, and more
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Our Creators Say
            </h2>
            <p className="text-xl text-gray-600">
              Join thousands of successful content creators
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="h-8 w-8 mr-3 text-blue-500">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400" fill="currentColor" />
                  ))}
                </div>
              </div>
              
              <blockquote className="text-gray-700 text-lg leading-relaxed mb-6">
                "This platform revolutionized my content creation. I can now produce 10x more videos with the same effort. The AI narration is incredibly natural."
              </blockquote>
              
              <div className="flex items-center">
                <div className="h-12 w-12 rounded-full mr-4 flex items-center justify-center text-white font-bold text-lg bg-blue-500">
                  E
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    Emma Rodriguez
                  </div>
                  <div className="text-gray-600 text-sm">
                    YouTube Creator with 500K+ subscribers
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="h-8 w-8 mr-3 text-blue-500">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400" fill="currentColor" />
                  ))}
                </div>
              </div>
              
              <blockquote className="text-gray-700 text-lg leading-relaxed mb-6">
                "Perfect for creating professional content for LinkedIn. The visualizations are always on point and the quality is outstanding."
              </blockquote>
              
              <div className="flex items-center">
                <div className="h-12 w-12 rounded-full mr-4 flex items-center justify-center text-white font-bold text-lg bg-blue-500">
                  D
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    David Park
                  </div>
                  <div className="text-gray-600 text-sm">
                    LinkedIn Influencer & Entrepreneur
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

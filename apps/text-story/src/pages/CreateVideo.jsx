import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Video, Upload, Play, Download, Settings, Wand2 } from 'lucide-react';
import { Button, Input, Card } from '@imagination/common';

const CreateVideo = () => {
  const [storyText, setStoryText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideo, setGeneratedVideo] = useState(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Simulate AI processing
    setTimeout(() => {
      setGeneratedVideo({
        id: Date.now(),
        title: 'Generated Video',
        duration: '2:30',
        status: 'Ready'
      });
      setIsGenerating(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Create Video</h1>
          <p className="mt-2 text-gray-600">Transform your text story into an engaging video</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <Card title="Your Story" className="p-6">
              <Input
                multiline
                rows={8}
                value={storyText}
                onChange={(e) => setStoryText(e.target.value)}
                placeholder="Write your story here... The AI will transform it into a video with narration, visuals, and effects."
                showLength
                maxLength={1000}
                className="mb-4"
              />
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">
                  {storyText.length} characters
                </span>
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  Load from file
                </button>
              </div>
            </Card>

            {/* Settings */}
            <Card title="Video Settings" className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Voice Style
                  </label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>Professional Male</option>
                    <option>Professional Female</option>
                    <option>Casual Male</option>
                    <option>Casual Female</option>
                    <option>Narrator</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Video Style
                  </label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>Modern & Clean</option>
                    <option>Cinematic</option>
                    <option>Animated</option>
                    <option>Documentary</option>
                    <option>Social Media</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration
                  </label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>Auto (AI decides)</option>
                    <option>30 seconds</option>
                    <option>1 minute</option>
                    <option>2 minutes</option>
                    <option>5 minutes</option>
                  </select>
                </div>
              </div>
            </Card>
          </div>

          {/* Output Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Preview</h2>
              
              {!generatedVideo ? (
                <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                  {isGenerating ? (
                    <div className="text-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"
                      />
                      <p className="text-gray-600">AI is creating your video...</p>
                      <p className="text-sm text-gray-500 mt-2">This may take a few minutes</p>
                    </div>
                  ) : (
                    <div className="text-center text-gray-500">
                      <Video className="h-16 w-16 mx-auto mb-4 opacity-50" />
                      <p>Your video will appear here</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
                    <button className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-4 transition-all">
                      <Play className="h-8 w-8 text-white" />
                    </button>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-medium text-gray-900">{generatedVideo.title}</h3>
                      <p className="text-sm text-gray-600">{generatedVideo.duration}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 text-gray-600 hover:text-gray-800">
                        <Settings className="h-5 w-5" />
                      </button>
                      <button className="p-2 text-gray-600 hover:text-gray-800">
                        <Download className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Generate Button */}
            <Button
              onClick={handleGenerate}
              disabled={!storyText.trim() || isGenerating}
              loading={isGenerating}
              iconName="Wand2"
              fullWidth
              size="lg"
              gradient
              className="py-4"
            >
              {isGenerating ? 'Generating...' : 'Generate Video'}
            </Button>

            {/* Tips */}
            <div className="bg-blue-50 rounded-lg p-4">
              <h3 className="font-medium text-blue-900 mb-2">💡 Tips for better results</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Write clear, engaging stories</li>
                <li>• Include dialogue and descriptions</li>
                <li>• Keep it between 100-1000 words</li>
                <li>• Use active voice and vivid language</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateVideo;

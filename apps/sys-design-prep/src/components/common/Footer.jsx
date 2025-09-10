import React from 'react';
import { Code2, Github, Twitter, Linkedin, Mail, ArrowRight, Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-3 rounded-2xl shadow-lg">
                <Code2 className="h-8 w-8 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold">Sysdesignprep</span>
              </div>
            </div>
            <p className="text-gray-400 mb-8 max-w-md leading-relaxed">
              Master system design with the world's most comprehensive platform. Join 150K+ engineers 
              who've transformed their careers and landed their dream jobs at top tech companies.
            </p>
            
            <div className="flex space-x-4 mb-8">
              <a href="#" className="bg-gray-800 p-3 rounded-xl hover:bg-gray-700 transition-colors group">
                <Twitter className="h-5 w-5 text-gray-400 group-hover:text-white" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-xl hover:bg-gray-700 transition-colors group">
                <Github className="h-5 w-5 text-gray-400 group-hover:text-white" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-xl hover:bg-gray-700 transition-colors group">
                <Linkedin className="h-5 w-5 text-gray-400 group-hover:text-white" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-xl hover:bg-gray-700 transition-colors group">
                <Mail className="h-5 w-5 text-gray-400 group-hover:text-white" />
              </a>
            </div>

            <div className="bg-gradient-to-r from-emerald-600/20 to-teal-600/20 border border-emerald-500/30 rounded-2xl p-6">
              <h4 className="font-semibold mb-2 text-emerald-300">Stay Updated</h4>
              <p className="text-gray-400 text-sm mb-4">Get the latest system design trends and interview tips</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 bg-gray-800 border border-gray-700 rounded-l-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500"
                />
                <button className="bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-3 rounded-r-xl hover:from-emerald-600 hover:to-teal-700 transition-all">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-6 text-lg">Platform</h3>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">HLD Problems</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">LLD Problems</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">Mock Interviews</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">Design Studio</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">Competitions</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">Leaderboards</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-6 text-lg">Learning</h3>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">Courses</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">Tutorials</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">Case Studies</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">Best Practices</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">Templates</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">Cheat Sheets</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-6 text-lg">Support</h3>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">Community</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">API Reference</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">Status Page</a></li>
              <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-6 mb-4 md:mb-0">
              <p className="text-gray-400 text-sm">
                © 2025 SystemCraft. All rights reserved.
              </p>
              <div className="flex items-center space-x-4 text-xs text-gray-500">
                <span className="bg-emerald-600 w-2 h-2 rounded-full animate-pulse"></span>
                <span>All systems operational</span>
              </div>
            </div>
            
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Security</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
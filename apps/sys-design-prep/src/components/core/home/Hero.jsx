import React from "react";
import {
  ArrowRight,
  Sparkles,
  Users,
  BookOpen,
  TrendingUp,
} from "lucide-react";

const Hero = () => {
  return (
    <section className="py-24">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-800 px-6 py-3 rounded-full text-sm font-semibold mb-8 border border-emerald-200/50 shadow-sm">
            <Sparkles className="h-4 w-4 mr-2 text-emerald-600" />
            #1 System Design Learning Platform
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-8">
            <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
              Design Systems
            </span>
            <br />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 bg-clip-text text-transparent">
              Like a Pro
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed font-light">
            Master both{" "}
            <span className="font-semibold text-emerald-600">High-Level</span>{" "}
            and{" "}
            <span className="font-semibold text-teal-600">
              Low-Level Design
            </span>{" "}
            with our interactive platform. Practice real interview questions,
            compete globally, and land your dream job.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <button className="group bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl flex items-center">
              Start Practicing Free
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
            <button className="group border-2 border-gray-300 text-gray-700 px-10 py-5 rounded-2xl font-bold text-lg hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50 transition-all duration-300 transform hover:-translate-y-1">
              View Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

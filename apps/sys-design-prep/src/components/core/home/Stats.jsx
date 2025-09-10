import React from 'react';
import { Users, BookOpen, TrendingUp, MessageCircle, Award, Globe } from 'lucide-react';

const Stats = () => {
  const stats = [
    {
      icon: BookOpen,
      number: '800+',
      label: 'Design Problems',
      sublabel: 'HLD & LLD Combined',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100'
    },
    {
      icon: Users,
      number: '150K+',
      label: 'Active Engineers',
      sublabel: 'Learning Daily',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: Award,
      number: '98%',
      label: 'Success Rate',
      sublabel: 'In FAANG Interviews',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      icon: Globe,
      number: '50+',
      label: 'Countries',
      sublabel: 'Global Community',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      icon: TrendingUp,
      number: '2.5M+',
      label: 'Solutions',
      sublabel: 'Submitted Monthly',
      color: 'text-teal-600',
      bgColor: 'bg-teal-100'
    },
    {
      icon: MessageCircle,
      number: '24/7',
      label: 'Expert Support',
      sublabel: 'Always Available',
      color: 'text-pink-600',
      bgColor: 'bg-pink-100'
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/50 to-teal-50/50"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trusted by Engineers Worldwide
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join the largest community of system design enthusiasts and accelerate your career growth
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="group text-center p-6 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100/50">
              <div className="flex justify-center mb-4">
                <div className={`p-4 rounded-2xl ${stat.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-700 font-semibold mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-gray-500">
                {stat.sublabel}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
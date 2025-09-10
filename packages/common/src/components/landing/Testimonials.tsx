import React, { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';
import { AppConfig, TestimonialsConfig } from '../../types';
import { loadAppConfig } from '../../utils/configLoader';

interface TestimonialsProps {
  config?: AppConfig;
}

const Testimonials: React.FC<TestimonialsProps> = ({ config: propConfig }) => {
  const [appConfig, setAppConfig] = useState<AppConfig | null>(propConfig || null);

  useEffect(() => {
    if (propConfig) {
      setAppConfig(propConfig);
    } else {
      loadAppConfig().then(setAppConfig);
    }
  }, [propConfig]);

  if (!appConfig) {
    return (
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="h-8 bg-gray-300 rounded w-64 mx-auto mb-4 animate-pulse"></div>
            <div className="h-6 bg-gray-300 rounded w-48 mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm">
                <div className="h-4 bg-gray-300 rounded w-full mb-4 animate-pulse"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4 mb-4 animate-pulse"></div>
                <div className="h-4 bg-gray-300 rounded w-1/2 animate-pulse"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const config = appConfig.landingPage.testimonials;
  const primaryColor = appConfig.theme.primary[600];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${
          i < rating ? 'text-yellow-400' : 'text-gray-300'
        }`}
        fill={i < rating ? 'currentColor' : 'none'}
      />
    ));
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {config.title}
          </h2>
          <p className="text-xl text-gray-600">
            {config.subtitle}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {config.items.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <Quote 
                  className="h-8 w-8 mr-3" 
                  style={{ color: primaryColor }}
                />
                <div className="flex">
                  {renderStars(testimonial.rating)}
                </div>
              </div>
              
              <blockquote className="text-gray-700 text-lg leading-relaxed mb-6">
                "{testimonial.content}"
              </blockquote>
              
              <div className="flex items-center">
                <div 
                  className="h-12 w-12 rounded-full mr-4 flex items-center justify-center text-white font-bold text-lg"
                  style={{ backgroundColor: primaryColor }}
                >
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

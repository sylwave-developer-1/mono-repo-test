import React, { useState, useEffect } from 'react';
import { BookOpen, TrendingUp, Users, Zap, Shield, Globe, Video, Image, Share2 } from 'lucide-react';
import { AppConfig, FeaturesConfig } from '../../types';
import { loadAppConfig } from '../../utils/configLoader';

const iconMap = {
  BookOpen,
  TrendingUp,
  Users,
  Zap,
  Shield,
  Globe,
  Video,
  Image,
  Share2,
};

interface FeaturesProps {
  config?: AppConfig;
}

const Features: React.FC<FeaturesProps> = ({ config: propConfig }) => {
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
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="h-8 bg-gray-300 rounded w-96 mx-auto mb-4 animate-pulse"></div>
            <div className="h-6 bg-gray-300 rounded w-64 mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="text-center p-6">
                <div className="h-16 w-16 bg-gray-300 rounded-full mx-auto mb-4 animate-pulse"></div>
                <div className="h-6 bg-gray-300 rounded w-32 mx-auto mb-2 animate-pulse"></div>
                <div className="h-4 bg-gray-300 rounded w-full animate-pulse"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const config = appConfig.landingPage.features;
  const primaryColor = appConfig.theme.primary[600];
  const primaryBgColor = appConfig.theme.primary[50];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {config.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {config.subtitle}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {config.items.map((feature, index) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap] || BookOpen;
            
            return (
              <div key={index} className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow duration-300">
                <div 
                  className="h-16 w-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                  style={{ backgroundColor: primaryBgColor }}
                >
                  <IconComponent 
                    className="h-8 w-8" 
                    style={{ color: primaryColor }}
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;

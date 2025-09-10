import React, { useState, useEffect } from 'react';
import { AppConfig, StatsConfig } from '../../types';
import { loadAppConfig } from '../../utils/configLoader';

interface StatsProps {
  config?: AppConfig;
}

const Stats: React.FC<StatsProps> = ({ config: propConfig }) => {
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
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="h-8 bg-gray-300 rounded w-64 mx-auto mb-4 animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="text-center">
                <div className="h-12 bg-gray-300 rounded w-24 mx-auto mb-2 animate-pulse"></div>
                <div className="h-6 bg-gray-300 rounded w-32 mx-auto animate-pulse"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const config = appConfig.landingPage.stats;
  const primaryColor = appConfig.theme.primary[600];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {config.title}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {config.items.map((item, index) => (
            <div key={index} className="text-center">
              <div 
                className="text-4xl md:text-5xl font-bold mb-2"
                style={{ color: primaryColor }}
              >
                {item.number}
              </div>
              <div className="text-lg text-gray-600 font-medium">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;

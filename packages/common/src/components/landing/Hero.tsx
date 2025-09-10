import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { AppConfig, HeroConfig } from '../../types';
import { loadAppConfig } from '../../utils/configLoader';

interface HeroProps {
  onGetStarted?: () => void;
  onViewDemo?: () => void;
  config?: AppConfig;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted, onViewDemo, config: propConfig }) => {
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
          <div className="text-center">
            <div className="h-8 bg-gray-300 rounded-full w-64 mx-auto mb-8 animate-pulse"></div>
            <div className="h-16 bg-gray-300 rounded w-96 mx-auto mb-8 animate-pulse"></div>
            <div className="h-6 bg-gray-300 rounded w-full max-w-4xl mx-auto mb-12 animate-pulse"></div>
          </div>
        </div>
      </section>
    );
  }

  const config = appConfig.landingPage.hero;
  const primaryColor = appConfig.theme.primary[600];
  const primaryHoverColor = appConfig.theme.primary[700];
  const secondaryColor = appConfig.theme.secondary[600];

  return (
    <section className="py-24">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div 
            className="inline-flex items-center text-white px-6 py-3 rounded-full text-sm font-semibold mb-8 border shadow-sm"
            style={{ 
              background: `linear-gradient(to right, ${primaryColor}20, ${secondaryColor}20)`,
              color: primaryColor,
              borderColor: `${primaryColor}50`
            }}
          >
            <Sparkles className="h-4 w-4 mr-2" style={{ color: primaryColor }} />
            {config.badge}
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-8">
            <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
              {config.title.line1}
            </span>
            <br />
            <span 
              className="bg-clip-text text-transparent"
              style={{ 
                background: `linear-gradient(to right, ${primaryColor}, ${secondaryColor}, ${primaryColor})`
              }}
            >
              {config.title.line2}
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed font-light">
            {config.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <button 
              onClick={onGetStarted}
              className="group text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl flex items-center"
              style={{ 
                background: `linear-gradient(to right, ${primaryColor}, ${secondaryColor})`
              }}
            >
              {config.cta.primary}
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
            <button 
              onClick={onViewDemo}
              className="group border-2 border-gray-300 text-gray-700 px-10 py-5 rounded-2xl font-bold text-lg hover:border-gray-400 hover:text-gray-800 hover:bg-gray-50 transition-all duration-300 transform hover:-translate-y-1"
            >
              {config.cta.secondary}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

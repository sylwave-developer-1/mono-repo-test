import React from 'react';
import { AppConfig } from '../../types';
interface HeroProps {
    onGetStarted?: () => void;
    onViewDemo?: () => void;
    config?: AppConfig;
}
declare const Hero: React.FC<HeroProps>;
export default Hero;

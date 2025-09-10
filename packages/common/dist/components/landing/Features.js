import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { BookOpen, TrendingUp, Users, Zap, Shield, Globe, Video, Image, Share2 } from 'lucide-react';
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
const Features = ({ config: propConfig }) => {
    const [appConfig, setAppConfig] = useState(propConfig || null);
    useEffect(() => {
        if (propConfig) {
            setAppConfig(propConfig);
        }
        else {
            loadAppConfig().then(setAppConfig);
        }
    }, [propConfig]);
    if (!appConfig) {
        return (_jsx("section", { className: "py-24", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("div", { className: "h-8 bg-gray-300 rounded w-96 mx-auto mb-4 animate-pulse" }), _jsx("div", { className: "h-6 bg-gray-300 rounded w-64 mx-auto animate-pulse" })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8", children: [1, 2, 3].map((i) => (_jsxs("div", { className: "text-center p-6", children: [_jsx("div", { className: "h-16 w-16 bg-gray-300 rounded-full mx-auto mb-4 animate-pulse" }), _jsx("div", { className: "h-6 bg-gray-300 rounded w-32 mx-auto mb-2 animate-pulse" }), _jsx("div", { className: "h-4 bg-gray-300 rounded w-full animate-pulse" })] }, i))) })] }) }));
    }
    const config = appConfig.landingPage.features;
    const primaryColor = appConfig.theme.primary[600];
    const primaryBgColor = appConfig.theme.primary[50];
    return (_jsx("section", { className: "py-24", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("h2", { className: "text-4xl md:text-5xl font-bold text-gray-900 mb-4", children: config.title }), _jsx("p", { className: "text-xl text-gray-600 max-w-3xl mx-auto", children: config.subtitle })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8", children: config.items.map((feature, index) => {
                        const IconComponent = iconMap[feature.icon] || BookOpen;
                        return (_jsxs("div", { className: "text-center p-6 rounded-2xl hover:shadow-lg transition-shadow duration-300", children: [_jsx("div", { className: "h-16 w-16 rounded-full mx-auto mb-4 flex items-center justify-center", style: { backgroundColor: primaryBgColor }, children: _jsx(IconComponent, { className: "h-8 w-8", style: { color: primaryColor } }) }), _jsx("h3", { className: "text-xl font-semibold text-gray-900 mb-3", children: feature.title }), _jsx("p", { className: "text-gray-600 leading-relaxed", children: feature.description })] }, index));
                    }) })] }) }));
};
export default Features;

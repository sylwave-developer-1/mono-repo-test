import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { loadAppConfig } from '../../utils/configLoader';
const Hero = ({ onGetStarted, onViewDemo, config: propConfig }) => {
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
        return (_jsx("section", { className: "py-24", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "h-8 bg-gray-300 rounded-full w-64 mx-auto mb-8 animate-pulse" }), _jsx("div", { className: "h-16 bg-gray-300 rounded w-96 mx-auto mb-8 animate-pulse" }), _jsx("div", { className: "h-6 bg-gray-300 rounded w-full max-w-4xl mx-auto mb-12 animate-pulse" })] }) }) }));
    }
    const config = appConfig.landingPage.hero;
    const primaryColor = appConfig.theme.primary[600];
    const primaryHoverColor = appConfig.theme.primary[700];
    const secondaryColor = appConfig.theme.secondary[600];
    return (_jsxs("section", { className: "py-24", children: [_jsx("div", { className: "absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" }), _jsx("div", { className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "text-center", children: [_jsxs("div", { className: "inline-flex items-center text-white px-6 py-3 rounded-full text-sm font-semibold mb-8 border shadow-sm", style: {
                                background: `linear-gradient(to right, ${primaryColor}20, ${secondaryColor}20)`,
                                color: primaryColor,
                                borderColor: `${primaryColor}50`
                            }, children: [_jsx(Sparkles, { className: "h-4 w-4 mr-2", style: { color: primaryColor } }), config.badge] }), _jsxs("h1", { className: "text-6xl md:text-7xl font-bold mb-8", children: [_jsx("span", { className: "bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent", children: config.title.line1 }), _jsx("br", {}), _jsx("span", { className: "bg-clip-text text-transparent", style: {
                                        background: `linear-gradient(to right, ${primaryColor}, ${secondaryColor}, ${primaryColor})`
                                    }, children: config.title.line2 })] }), _jsx("p", { className: "text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed font-light", children: config.description }), _jsxs("div", { className: "flex flex-col sm:flex-row gap-6 justify-center items-center mb-16", children: [_jsxs("button", { onClick: onGetStarted, className: "group text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl flex items-center", style: {
                                        background: `linear-gradient(to right, ${primaryColor}, ${secondaryColor})`
                                    }, children: [config.cta.primary, _jsx(ArrowRight, { className: "ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform duration-200" })] }), _jsx("button", { onClick: onViewDemo, className: "group border-2 border-gray-300 text-gray-700 px-10 py-5 rounded-2xl font-bold text-lg hover:border-gray-400 hover:text-gray-800 hover:bg-gray-50 transition-all duration-300 transform hover:-translate-y-1", children: config.cta.secondary })] })] }) })] }));
};
export default Hero;

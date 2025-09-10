import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';
import { loadAppConfig } from '../../utils/configLoader';
const Testimonials = ({ config: propConfig }) => {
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
        return (_jsx("section", { className: "py-24 bg-gray-50", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("div", { className: "h-8 bg-gray-300 rounded w-64 mx-auto mb-4 animate-pulse" }), _jsx("div", { className: "h-6 bg-gray-300 rounded w-48 mx-auto animate-pulse" })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: [1, 2].map((i) => (_jsxs("div", { className: "bg-white p-6 rounded-2xl shadow-sm", children: [_jsx("div", { className: "h-4 bg-gray-300 rounded w-full mb-4 animate-pulse" }), _jsx("div", { className: "h-4 bg-gray-300 rounded w-3/4 mb-4 animate-pulse" }), _jsx("div", { className: "h-4 bg-gray-300 rounded w-1/2 animate-pulse" })] }, i))) })] }) }));
    }
    const config = appConfig.landingPage.testimonials;
    const primaryColor = appConfig.theme.primary[600];
    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (_jsx(Star, { className: `h-5 w-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`, fill: i < rating ? 'currentColor' : 'none' }, i)));
    };
    return (_jsx("section", { className: "py-24 bg-gray-50", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("h2", { className: "text-4xl md:text-5xl font-bold text-gray-900 mb-4", children: config.title }), _jsx("p", { className: "text-xl text-gray-600", children: config.subtitle })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: config.items.map((testimonial, index) => (_jsxs("div", { className: "bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300", children: [_jsxs("div", { className: "flex items-center mb-4", children: [_jsx(Quote, { className: "h-8 w-8 mr-3", style: { color: primaryColor } }), _jsx("div", { className: "flex", children: renderStars(testimonial.rating) })] }), _jsxs("blockquote", { className: "text-gray-700 text-lg leading-relaxed mb-6", children: ["\"", testimonial.content, "\""] }), _jsxs("div", { className: "flex items-center", children: [_jsx("div", { className: "h-12 w-12 rounded-full mr-4 flex items-center justify-center text-white font-bold text-lg", style: { backgroundColor: primaryColor }, children: testimonial.name.charAt(0) }), _jsxs("div", { children: [_jsx("div", { className: "font-semibold text-gray-900", children: testimonial.name }), _jsx("div", { className: "text-gray-600 text-sm", children: testimonial.role })] })] })] }, index))) })] }) }));
};
export default Testimonials;

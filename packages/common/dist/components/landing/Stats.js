import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { loadAppConfig } from '../../utils/configLoader';
const Stats = ({ config: propConfig }) => {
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
        return (_jsx("section", { className: "py-16 bg-gray-50", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx("div", { className: "text-center mb-12", children: _jsx("div", { className: "h-8 bg-gray-300 rounded w-64 mx-auto mb-4 animate-pulse" }) }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8", children: [1, 2, 3].map((i) => (_jsxs("div", { className: "text-center", children: [_jsx("div", { className: "h-12 bg-gray-300 rounded w-24 mx-auto mb-2 animate-pulse" }), _jsx("div", { className: "h-6 bg-gray-300 rounded w-32 mx-auto animate-pulse" })] }, i))) })] }) }));
    }
    const config = appConfig.landingPage.stats;
    const primaryColor = appConfig.theme.primary[600];
    return (_jsx("section", { className: "py-16 bg-gray-50", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx("div", { className: "text-center mb-12", children: _jsx("h2", { className: "text-3xl md:text-4xl font-bold text-gray-900 mb-4", children: config.title }) }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8", children: config.items.map((item, index) => (_jsxs("div", { className: "text-center", children: [_jsx("div", { className: "text-4xl md:text-5xl font-bold mb-2", style: { color: primaryColor }, children: item.number }), _jsx("div", { className: "text-lg text-gray-600 font-medium", children: item.label })] }, index))) })] }) }));
};
export default Stats;

import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, LogOut } from 'lucide-react';
import { loadAppConfig } from '../utils/configLoader';
const Navbar = ({ isAuthenticated = false, onLogout, user, configFileName = 'app1Config.json', config: propConfig }) => {
    const [config, setConfig] = useState(propConfig || null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    const location = useLocation();
    useEffect(() => {
        if (propConfig) {
            setConfig(propConfig);
        }
        else {
            loadAppConfig(configFileName).then(setConfig);
        }
    }, [propConfig, configFileName]);
    if (!config) {
        return (_jsx("nav", { className: "bg-white shadow-sm border-b", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: _jsx("div", { className: "flex justify-between h-16", children: _jsx("div", { className: "flex items-center", children: _jsx("div", { className: "h-8 w-8 bg-gray-300 rounded animate-pulse" }) }) }) }) }));
    }
    const navItems = isAuthenticated
        ? config.navigation.afterLogin
        : config.navigation.beforeLogin;
    const primaryColor = config.theme.primary[600];
    const primaryHoverColor = config.theme.primary[700];
    const renderNavItem = (item) => {
        const isActive = location.pathname === item.path;
        return (_jsx(Link, { to: item.path, className: `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${isActive
                ? `text-white bg-[${primaryColor}]`
                : `text-gray-700 hover:text-[${primaryHoverColor}] hover:bg-gray-100`}`, onClick: () => setIsMobileMenuOpen(false), children: item.label }, item.path));
    };
    return (_jsx("nav", { className: "bg-white shadow-sm border-b", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "flex justify-between h-16", children: [_jsx("div", { className: "flex items-center", children: _jsxs(Link, { to: "/", className: "flex items-center space-x-2", children: [_jsx("div", { className: "h-8 w-8 rounded-lg flex items-center justify-center text-white font-bold text-lg", style: { backgroundColor: primaryColor }, children: config.appName.charAt(0) }), _jsx("span", { className: "text-xl font-bold text-gray-900", children: config.appName })] }) }), _jsxs("div", { className: "hidden md:flex items-center space-x-4", children: [navItems.map(renderNavItem), isAuthenticated ? (_jsxs("div", { className: "relative", children: [_jsxs("button", { onClick: () => setIsProfileDropdownOpen(!isProfileDropdownOpen), className: "flex items-center space-x-2 text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium", children: [_jsx(User, { className: "h-5 w-5" }), _jsx("span", { children: user?.name || 'User' })] }), isProfileDropdownOpen && (_jsxs("div", { className: "absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border", children: [_jsxs("div", { className: "px-4 py-2 text-sm text-gray-700 border-b", children: [_jsx("div", { className: "font-medium", children: user?.name || 'User' }), _jsx("div", { className: "text-gray-500", children: user?.email })] }), _jsxs("button", { onClick: () => {
                                                        onLogout?.();
                                                        setIsProfileDropdownOpen(false);
                                                    }, className: "flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100", children: [_jsx(LogOut, { className: "h-4 w-4 mr-2" }), "Sign out"] })] }))] })) : (_jsxs("div", { className: "flex items-center space-x-2", children: [_jsx(Link, { to: "/login", className: "text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium", children: "Sign In" }), _jsx(Link, { to: "/signup", className: "text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 hover:opacity-90", style: {
                                                backgroundColor: primaryColor
                                            }, children: "Sign Up" })] }))] }), _jsx("div", { className: "md:hidden flex items-center", children: _jsx("button", { onClick: () => setIsMobileMenuOpen(!isMobileMenuOpen), className: "text-gray-700 hover:text-gray-900 p-2", children: isMobileMenuOpen ? (_jsx(X, { className: "h-6 w-6" })) : (_jsx(Menu, { className: "h-6 w-6" })) }) })] }), isMobileMenuOpen && (_jsx("div", { className: "md:hidden", children: _jsxs("div", { className: "px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50", children: [navItems.map(renderNavItem), isAuthenticated ? (_jsxs("div", { className: "border-t pt-4", children: [_jsxs("div", { className: "px-3 py-2 text-sm text-gray-700", children: [_jsx("div", { className: "font-medium", children: user?.name || 'User' }), _jsx("div", { className: "text-gray-500", children: user?.email })] }), _jsxs("button", { onClick: () => {
                                            onLogout?.();
                                            setIsMobileMenuOpen(false);
                                        }, className: "flex items-center w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md", children: [_jsx(LogOut, { className: "h-4 w-4 mr-2" }), "Sign out"] })] })) : (_jsxs("div", { className: "border-t pt-4 space-y-1", children: [_jsx(Link, { to: "/login", className: "block px-3 py-2 text-gray-700 hover:text-gray-900 rounded-md text-sm font-medium", onClick: () => setIsMobileMenuOpen(false), children: "Sign In" }), _jsx(Link, { to: "/signup", className: "block px-3 py-2 text-white rounded-md text-sm font-medium", style: { backgroundColor: primaryColor }, onClick: () => setIsMobileMenuOpen(false), children: "Sign Up" })] }))] }) }))] }) }));
};
export default Navbar;

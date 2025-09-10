import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { loadAppConfig } from '../../utils/configLoader';
const LoginForm = ({ onSubmit, loading = false, error, configFileName = 'app1Config.json', config: propConfig }) => {
    const [appConfig, setAppConfig] = useState(propConfig || null);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    useEffect(() => {
        if (propConfig) {
            setAppConfig(propConfig);
        }
        else {
            loadAppConfig(configFileName).then(setAppConfig);
        }
    }, [propConfig, configFileName]);
    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSubmit) {
            onSubmit(formData);
        }
        else {
            console.log('Login form submitted:', formData);
        }
    };
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
    if (!appConfig) {
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "max-w-md w-full space-y-8", children: [_jsxs("div", { className: "text-center", children: [_jsx("div", { className: "h-8 bg-gray-300 rounded w-48 mx-auto mb-4 animate-pulse" }), _jsx("div", { className: "h-6 bg-gray-300 rounded w-64 mx-auto animate-pulse" })] }), _jsxs("div", { className: "space-y-4", children: [_jsx("div", { className: "h-12 bg-gray-300 rounded animate-pulse" }), _jsx("div", { className: "h-12 bg-gray-300 rounded animate-pulse" }), _jsx("div", { className: "h-12 bg-gray-300 rounded animate-pulse" })] })] }) }));
    }
    const config = appConfig.auth.login;
    const primaryColor = appConfig.theme.primary[600];
    const primaryHoverColor = appConfig.theme.primary[700];
    return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "max-w-md w-full space-y-8", children: [_jsxs("div", { className: "text-center", children: [_jsx("h2", { className: "mt-6 text-3xl font-bold text-gray-900", children: config.title }), _jsx("p", { className: "mt-2 text-sm text-gray-600", children: config.subtitle })] }), _jsxs("form", { className: "mt-8 space-y-6", onSubmit: handleSubmit, children: [_jsxs("div", { className: "space-y-4", children: [_jsxs("div", { children: [_jsx("label", { htmlFor: "email", className: "block text-sm font-medium text-gray-700", children: "Email address" }), _jsxs("div", { className: "mt-1 relative", children: [_jsx("div", { className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none", children: _jsx(Mail, { className: "h-5 w-5 text-gray-400" }) }), _jsx("input", { id: "email", name: "email", type: "email", autoComplete: "email", required: true, className: "appearance-none relative block w-full pl-10 pr-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:border-transparent", style: {
                                                        '--tw-ring-color': primaryColor,
                                                        '--tw-ring-offset-color': '#fff'
                                                    }, placeholder: "Enter your email", value: formData.email, onChange: handleChange })] })] }), _jsxs("div", { children: [_jsx("label", { htmlFor: "password", className: "block text-sm font-medium text-gray-700", children: "Password" }), _jsxs("div", { className: "mt-1 relative", children: [_jsx("div", { className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none", children: _jsx(Lock, { className: "h-5 w-5 text-gray-400" }) }), _jsx("input", { id: "password", name: "password", type: showPassword ? 'text' : 'password', autoComplete: "current-password", required: true, className: "appearance-none relative block w-full pl-10 pr-10 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:border-transparent", style: {
                                                        '--tw-ring-color': primaryColor,
                                                        '--tw-ring-offset-color': '#fff'
                                                    }, placeholder: "Enter your password", value: formData.password, onChange: handleChange }), _jsx("button", { type: "button", className: "absolute inset-y-0 right-0 pr-3 flex items-center", onClick: () => setShowPassword(!showPassword), children: showPassword ? (_jsx(EyeOff, { className: "h-5 w-5 text-gray-400" })) : (_jsx(Eye, { className: "h-5 w-5 text-gray-400" })) })] })] })] }), _jsx("div", { className: "flex items-center justify-between", children: _jsx("div", { className: "text-sm", children: _jsx(Link, { to: "/forgot-password", className: "font-medium hover:underline", style: { color: primaryColor }, children: config.forgotPasswordText }) }) }), error && (_jsx("div", { className: "bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm", children: error })), _jsx("div", { children: _jsx("button", { type: "submit", disabled: loading, className: "group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200", style: {
                                    backgroundColor: primaryColor,
                                    '--tw-ring-color': primaryColor
                                }, children: loading ? (_jsx("div", { className: "animate-spin rounded-full h-5 w-5 border-b-2 border-white" })) : ('Sign in') }) }), _jsxs("div", { className: "text-center text-sm", children: [_jsxs("span", { className: "text-gray-600", children: [config.noAccountText, " "] }), _jsx(Link, { to: "/signup", className: "font-medium hover:underline", style: { color: primaryColor }, children: config.signupLinkText })] })] })] }) }));
};
export default LoginForm;

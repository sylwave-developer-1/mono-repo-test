import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import { loadAppConfig } from '../../utils/configLoader';
const SignupForm = ({ onSubmit, loading = false, error, configFileName = 'app1Config.json', config: propConfig }) => {
    const [appConfig, setAppConfig] = useState(propConfig || null);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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
            console.log('Signup form submitted:', formData);
        }
    };
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
    if (!appConfig) {
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "max-w-md w-full space-y-8", children: [_jsxs("div", { className: "text-center", children: [_jsx("div", { className: "h-8 bg-gray-300 rounded w-48 mx-auto mb-4 animate-pulse" }), _jsx("div", { className: "h-6 bg-gray-300 rounded w-64 mx-auto animate-pulse" })] }), _jsx("div", { className: "space-y-4", children: [1, 2, 3, 4, 5].map((i) => (_jsx("div", { className: "h-12 bg-gray-300 rounded animate-pulse" }, i))) })] }) }));
    }
    const config = appConfig.auth.signup;
    const primaryColor = appConfig.theme.primary[600];
    return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "max-w-md w-full space-y-8", children: [_jsxs("div", { className: "text-center", children: [_jsx("h2", { className: "mt-6 text-3xl font-bold text-gray-900", children: config.title }), _jsx("p", { className: "mt-2 text-sm text-gray-600", children: config.subtitle })] }), _jsxs("form", { className: "mt-8 space-y-6", onSubmit: handleSubmit, children: [_jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsx("label", { htmlFor: "firstName", className: "block text-sm font-medium text-gray-700", children: "First Name" }), _jsxs("div", { className: "mt-1 relative", children: [_jsx("div", { className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none", children: _jsx(User, { className: "h-5 w-5 text-gray-400" }) }), _jsx("input", { id: "firstName", name: "firstName", type: "text", autoComplete: "given-name", required: true, className: "appearance-none relative block w-full pl-10 pr-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:border-transparent", style: {
                                                                '--tw-ring-color': primaryColor,
                                                                '--tw-ring-offset-color': '#fff'
                                                            }, placeholder: "First name", value: formData.firstName, onChange: handleChange })] })] }), _jsxs("div", { children: [_jsx("label", { htmlFor: "lastName", className: "block text-sm font-medium text-gray-700", children: "Last Name" }), _jsxs("div", { className: "mt-1 relative", children: [_jsx("div", { className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none", children: _jsx(User, { className: "h-5 w-5 text-gray-400" }) }), _jsx("input", { id: "lastName", name: "lastName", type: "text", autoComplete: "family-name", required: true, className: "appearance-none relative block w-full pl-10 pr-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:border-transparent", style: {
                                                                '--tw-ring-color': primaryColor,
                                                                '--tw-ring-offset-color': '#fff'
                                                            }, placeholder: "Last name", value: formData.lastName, onChange: handleChange })] })] })] }), _jsxs("div", { children: [_jsx("label", { htmlFor: "email", className: "block text-sm font-medium text-gray-700", children: "Email address" }), _jsxs("div", { className: "mt-1 relative", children: [_jsx("div", { className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none", children: _jsx(Mail, { className: "h-5 w-5 text-gray-400" }) }), _jsx("input", { id: "email", name: "email", type: "email", autoComplete: "email", required: true, className: "appearance-none relative block w-full pl-10 pr-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:border-transparent", style: {
                                                        '--tw-ring-color': primaryColor,
                                                        '--tw-ring-offset-color': '#fff'
                                                    }, placeholder: "Enter your email", value: formData.email, onChange: handleChange })] })] }), _jsxs("div", { children: [_jsx("label", { htmlFor: "password", className: "block text-sm font-medium text-gray-700", children: "Password" }), _jsxs("div", { className: "mt-1 relative", children: [_jsx("div", { className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none", children: _jsx(Lock, { className: "h-5 w-5 text-gray-400" }) }), _jsx("input", { id: "password", name: "password", type: showPassword ? 'text' : 'password', autoComplete: "new-password", required: true, className: "appearance-none relative block w-full pl-10 pr-10 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:border-transparent", style: {
                                                        '--tw-ring-color': primaryColor,
                                                        '--tw-ring-offset-color': '#fff'
                                                    }, placeholder: "Create a password", value: formData.password, onChange: handleChange }), _jsx("button", { type: "button", className: "absolute inset-y-0 right-0 pr-3 flex items-center", onClick: () => setShowPassword(!showPassword), children: showPassword ? (_jsx(EyeOff, { className: "h-5 w-5 text-gray-400" })) : (_jsx(Eye, { className: "h-5 w-5 text-gray-400" })) })] })] }), _jsxs("div", { children: [_jsx("label", { htmlFor: "confirmPassword", className: "block text-sm font-medium text-gray-700", children: "Confirm Password" }), _jsxs("div", { className: "mt-1 relative", children: [_jsx("div", { className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none", children: _jsx(Lock, { className: "h-5 w-5 text-gray-400" }) }), _jsx("input", { id: "confirmPassword", name: "confirmPassword", type: showConfirmPassword ? 'text' : 'password', autoComplete: "new-password", required: true, className: "appearance-none relative block w-full pl-10 pr-10 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:border-transparent", style: {
                                                        '--tw-ring-color': primaryColor,
                                                        '--tw-ring-offset-color': '#fff'
                                                    }, placeholder: "Confirm your password", value: formData.confirmPassword, onChange: handleChange }), _jsx("button", { type: "button", className: "absolute inset-y-0 right-0 pr-3 flex items-center", onClick: () => setShowConfirmPassword(!showConfirmPassword), children: showConfirmPassword ? (_jsx(EyeOff, { className: "h-5 w-5 text-gray-400" })) : (_jsx(Eye, { className: "h-5 w-5 text-gray-400" })) })] })] })] }), error && (_jsx("div", { className: "bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm", children: error })), _jsx("div", { children: _jsx("button", { type: "submit", disabled: loading, className: "group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200", style: {
                                    backgroundColor: primaryColor,
                                    '--tw-ring-color': primaryColor
                                }, children: loading ? (_jsx("div", { className: "animate-spin rounded-full h-5 w-5 border-b-2 border-white" })) : ('Create Account') }) }), _jsxs("div", { className: "text-center text-sm", children: [_jsxs("span", { className: "text-gray-600", children: [config.hasAccountText, " "] }), _jsx(Link, { to: "/login", className: "font-medium hover:underline", style: { color: primaryColor }, children: config.loginLinkText })] })] })] }) }));
};
export default SignupForm;

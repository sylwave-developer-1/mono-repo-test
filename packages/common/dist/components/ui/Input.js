import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { Eye, EyeOff } from 'lucide-react';
const Input = ({ label, placeholder, name, value = '', onChange, onBlur, type = 'text', multiline = false, rows = 3, maxLength, disabled = false, required = false, error, helperText, leftIconName, rightIconName, showLength = false, className = '', inputClassName = '', labelClassName = '', }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const LeftIcon = leftIconName ? LucideIcons[leftIconName] : null;
    const RightIcon = rightIconName ? LucideIcons[rightIconName] : null;
    const isPassword = type === 'password';
    const inputType = isPassword && !showPassword ? 'password' : type;
    const baseInputClasses = `
    w-full px-4 py-3 text-gray-900 placeholder-gray-400 text-sm
    border rounded-lg transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
    disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed
    ${leftIconName ? 'pl-10' : ''}
    ${rightIconName || isPassword ? 'pr-10' : ''}
    ${error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'}
    ${isFocused && !error ? 'border-blue-500' : ''}
    ${inputClassName}
  `;
    const textareaClasses = `
    ${baseInputClasses}
    resize-none
  `;
    const inputClasses = `
    ${baseInputClasses}
  `;
    const renderInput = () => {
        if (multiline) {
            return (_jsx("textarea", { name: name, placeholder: placeholder, value: value, onChange: onChange, onBlur: onBlur, onFocus: () => setIsFocused(true), onBlurCapture: () => setIsFocused(false), maxLength: maxLength, disabled: disabled, required: required, rows: rows, className: textareaClasses }));
        }
        return (_jsx("input", { name: name, type: inputType, placeholder: placeholder, value: value, onChange: onChange, onBlur: onBlur, onFocus: () => setIsFocused(true), onBlurCapture: () => setIsFocused(false), maxLength: maxLength, disabled: disabled, required: required, className: inputClasses }));
    };
    return (_jsxs("div", { className: `relative ${className}`, children: [label && (_jsxs("div", { className: "flex justify-between items-center mb-2", children: [_jsxs("label", { className: `text-sm font-medium text-gray-700 ${labelClassName}`, children: [label, required && _jsx("span", { className: "text-red-500 ml-1", children: "*" })] }), showLength && maxLength && (_jsxs("span", { className: "text-xs text-gray-500", children: [value.length, "/", maxLength] }))] })), _jsxs("div", { className: "relative", children: [LeftIcon && typeof LeftIcon === 'function' && (_jsx("div", { className: "absolute left-3 top-1/2 transform -translate-y-1/2", children: React.createElement(LeftIcon, { className: "h-5 w-5 text-gray-400" }) })), renderInput(), _jsx("div", { className: "absolute right-3 top-1/2 transform -translate-y-1/2", children: isPassword ? (_jsx("button", { type: "button", onClick: () => setShowPassword(!showPassword), className: "text-gray-400 hover:text-gray-600 transition-colors", tabIndex: -1, children: showPassword ? (_jsx(EyeOff, { className: "h-5 w-5" })) : (_jsx(Eye, { className: "h-5 w-5" })) })) : RightIcon && typeof RightIcon === 'function' ? (React.createElement(RightIcon, { className: "h-5 w-5 text-gray-400" })) : null })] }), error && (_jsx("p", { className: "text-xs text-red-500 mt-1 ml-1", children: error })), helperText && !error && (_jsx("p", { className: "text-xs text-gray-500 mt-1 ml-1", children: helperText }))] }));
};
export default Input;

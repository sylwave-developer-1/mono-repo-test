import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
const Checkbox = ({ checked, onChange, disabled = false, label, description, size = 'md', variant = 'default', className = '', labelClassName = '', id, }) => {
    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-5 h-5',
        lg: 'w-6 h-6',
    };
    const iconSizes = {
        sm: 'h-3 w-3',
        md: 'h-4 w-4',
        lg: 'h-5 w-5',
    };
    const variantClasses = {
        default: checked
            ? 'bg-blue-500 border-blue-500'
            : 'bg-white border-gray-300',
        primary: checked
            ? 'bg-blue-500 border-blue-500'
            : 'bg-white border-gray-300',
        success: checked
            ? 'bg-green-500 border-green-500'
            : 'bg-white border-gray-300',
        warning: checked
            ? 'bg-yellow-500 border-yellow-500'
            : 'bg-white border-gray-300',
        danger: checked
            ? 'bg-red-500 border-red-500'
            : 'bg-white border-gray-300',
    };
    const disabledClasses = disabled
        ? 'opacity-50 cursor-not-allowed'
        : 'cursor-pointer';
    const handleClick = () => {
        if (!disabled && onChange) {
            onChange(!checked);
        }
    };
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;
    return (_jsxs("div", { className: `flex items-start space-x-3 ${className}`, children: [_jsxs(motion.div, { whileTap: { scale: disabled ? 1 : 0.95 }, className: `relative ${disabledClasses}`, onClick: handleClick, children: [_jsx("input", { type: "checkbox", id: checkboxId, checked: checked, onChange: () => { }, disabled: disabled, className: "sr-only" }), _jsx("div", { className: `
            ${sizeClasses[size]}
            rounded border-2 flex items-center justify-center
            transition-all duration-200
            ${variantClasses[variant]}
            ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}
            hover:shadow-sm
          `, children: checked && (_jsx(motion.div, { initial: { scale: 0 }, animate: { scale: 1 }, transition: { duration: 0.1 }, children: _jsx(Check, { className: `${iconSizes[size]} text-white`, strokeWidth: 2.5 }) })) })] }), (label || description) && (_jsxs("div", { className: "flex-1", children: [label && (_jsx("label", { htmlFor: checkboxId, className: `block text-sm font-medium text-gray-700 cursor-pointer ${labelClassName}`, children: label })), description && (_jsx("p", { className: "text-xs text-gray-500 mt-1", children: description }))] }))] }));
};
export default Checkbox;

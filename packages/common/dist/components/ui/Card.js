import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
const Card = ({ children, title, subtitle, header, footer, variant = 'default', size = 'md', hover = false, clickable = false, onClick, className = '', headerClassName = '', bodyClassName = '', footerClassName = '', }) => {
    const baseClasses = 'bg-white rounded-lg transition-all duration-200';
    const variantClasses = {
        default: 'shadow-sm',
        elevated: 'shadow-lg',
        outlined: 'border border-gray-200 shadow-sm',
        filled: 'bg-gray-50 border border-gray-200',
    };
    const sizeClasses = {
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
    };
    const hoverClasses = hover ? 'hover:shadow-md' : '';
    const clickableClasses = clickable ? 'cursor-pointer hover:shadow-lg' : '';
    const cardClasses = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${hoverClasses}
    ${clickableClasses}
    ${className}
  `;
    const bodySizeClasses = {
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
    };
    const bodyClasses = `
    ${bodySizeClasses[size]}
    ${bodyClassName}
  `;
    const CardComponent = clickable ? motion.div : 'div';
    const cardProps = clickable ? {
        whileHover: { scale: 1.02 },
        whileTap: { scale: 0.98 },
    } : {};
    return (_jsxs(CardComponent, { ...cardProps, className: cardClasses, onClick: onClick, children: [(title || subtitle || header) && (_jsx("div", { className: `border-b border-gray-200 ${headerClassName}`, children: header ? (header) : (_jsxs("div", { className: bodySizeClasses[size], children: [title && (_jsx("h3", { className: "text-lg font-semibold text-gray-900 mb-1", children: title })), subtitle && (_jsx("p", { className: "text-sm text-gray-600", children: subtitle }))] })) })), _jsx("div", { className: bodyClasses, children: children }), footer && (_jsx("div", { className: `border-t border-gray-200 ${footerClassName}`, children: _jsx("div", { className: bodySizeClasses[size], children: footer }) }))] }));
};
export default Card;

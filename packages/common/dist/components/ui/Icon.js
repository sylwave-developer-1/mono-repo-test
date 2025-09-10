import { jsx as _jsx } from "react/jsx-runtime";
import * as LucideIcons from 'lucide-react';
const Icon = ({ name, size = 'md', className = '', color, strokeWidth = 2, onClick, }) => {
    const sizeClasses = {
        xs: 'h-3 w-3',
        sm: 'h-4 w-4',
        md: 'h-5 w-5',
        lg: 'h-6 w-6',
        xl: 'h-8 w-8',
    };
    const IconComponent = LucideIcons[name];
    if (!IconComponent || typeof IconComponent !== 'function') {
        console.warn(`Icon "${name}" not found in Lucide Icons`);
        return null;
    }
    const iconClasses = `
    ${sizeClasses[size]}
    ${color ? '' : 'text-gray-400'}
    ${onClick ? 'cursor-pointer hover:text-gray-600' : ''}
    ${className}
  `;
    const iconStyle = color ? { color } : {};
    const Component = IconComponent;
    return (_jsx(Component, { className: iconClasses, style: iconStyle, strokeWidth: strokeWidth, onClick: onClick }));
};
export default Icon;

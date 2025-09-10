import React from 'react';
import * as LucideIcons from 'lucide-react';
export interface IconProps {
    name: keyof typeof LucideIcons;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    className?: string;
    color?: string;
    strokeWidth?: number;
    onClick?: () => void;
}
declare const Icon: React.FC<IconProps>;
export default Icon;

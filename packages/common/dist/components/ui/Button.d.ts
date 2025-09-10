import React from 'react';
import * as LucideIcons from 'lucide-react';
export interface ButtonProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg' | 'xl';
    iconName?: keyof typeof LucideIcons;
    iconPosition?: 'left' | 'right';
    loading?: boolean;
    disabled?: boolean;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset';
    className?: string;
    fullWidth?: boolean;
    gradient?: boolean;
}
declare const Button: React.FC<ButtonProps>;
export default Button;

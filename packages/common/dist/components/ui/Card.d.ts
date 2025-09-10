import React from 'react';
export interface CardProps {
    children: React.ReactNode;
    title?: string;
    subtitle?: string;
    header?: React.ReactNode;
    footer?: React.ReactNode;
    variant?: 'default' | 'elevated' | 'outlined' | 'filled';
    size?: 'sm' | 'md' | 'lg';
    hover?: boolean;
    clickable?: boolean;
    onClick?: () => void;
    className?: string;
    headerClassName?: string;
    bodyClassName?: string;
    footerClassName?: string;
}
declare const Card: React.FC<CardProps>;
export default Card;

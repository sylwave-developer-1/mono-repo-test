import React from 'react';
import { motion } from 'framer-motion';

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

const Card: React.FC<CardProps> = ({
  children,
  title,
  subtitle,
  header,
  footer,
  variant = 'default',
  size = 'md',
  hover = false,
  clickable = false,
  onClick,
  className = '',
  headerClassName = '',
  bodyClassName = '',
  footerClassName = '',
}) => {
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

  return (
    <CardComponent
      {...cardProps}
      className={cardClasses}
      onClick={onClick}
    >
      {/* Header */}
      {(title || subtitle || header) && (
        <div className={`border-b border-gray-200 ${headerClassName}`}>
          {header ? (
            header
          ) : (
            <div className={bodySizeClasses[size]}>
              {title && (
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-sm text-gray-600">
                  {subtitle}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Body */}
      <div className={bodyClasses}>
        {children}
      </div>

      {/* Footer */}
      {footer && (
        <div className={`border-t border-gray-200 ${footerClassName}`}>
          <div className={bodySizeClasses[size]}>
            {footer}
          </div>
        </div>
      )}
    </CardComponent>
  );
};

export default Card;

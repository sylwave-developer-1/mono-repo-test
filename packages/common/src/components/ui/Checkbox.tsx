import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

export interface CheckboxProps {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  description?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  className?: string;
  labelClassName?: string;
  id?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onChange,
  disabled = false,
  label,
  description,
  size = 'md',
  variant = 'default',
  className = '',
  labelClassName = '',
  id,
}) => {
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

  return (
    <div className={`flex items-start space-x-3 ${className}`}>
      <motion.div
        whileTap={{ scale: disabled ? 1 : 0.95 }}
        className={`relative ${disabledClasses}`}
        onClick={handleClick}
      >
        <input
          type="checkbox"
          id={checkboxId}
          checked={checked}
          onChange={() => {}} // Handled by onClick
          disabled={disabled}
          className="sr-only"
        />
        <div
          className={`
            ${sizeClasses[size]}
            rounded border-2 flex items-center justify-center
            transition-all duration-200
            ${variantClasses[variant]}
            ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}
            hover:shadow-sm
          `}
        >
          {checked && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.1 }}
            >
              <Check 
                className={`${iconSizes[size]} text-white`}
                strokeWidth={2.5}
              />
            </motion.div>
          )}
        </div>
      </motion.div>

      {(label || description) && (
        <div className="flex-1">
          {label && (
            <label
              htmlFor={checkboxId}
              className={`block text-sm font-medium text-gray-700 cursor-pointer ${labelClassName}`}
            >
              {label}
            </label>
          )}
          {description && (
            <p className="text-xs text-gray-500 mt-1">
              {description}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Checkbox;

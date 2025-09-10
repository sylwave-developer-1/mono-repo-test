import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { Eye, EyeOff } from 'lucide-react';

export interface InputProps {
  label?: string;
  placeholder?: string;
  name?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  multiline?: boolean;
  rows?: number;
  maxLength?: number;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  helperText?: string;
  leftIconName?: keyof typeof LucideIcons;
  rightIconName?: keyof typeof LucideIcons;
  showLength?: boolean;
  className?: string;
  inputClassName?: string;
  labelClassName?: string;
}

const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  name,
  value = '',
  onChange,
  onBlur,
  type = 'text',
  multiline = false,
  rows = 3,
  maxLength,
  disabled = false,
  required = false,
  error,
  helperText,
  leftIconName,
  rightIconName,
  showLength = false,
  className = '',
  inputClassName = '',
  labelClassName = '',
}) => {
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
      return (
        <textarea
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          onFocus={() => setIsFocused(true)}
          onBlurCapture={() => setIsFocused(false)}
          maxLength={maxLength}
          disabled={disabled}
          required={required}
          rows={rows}
          className={textareaClasses}
        />
      );
    }

    return (
      <input
        name={name}
        type={inputType}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        onFocus={() => setIsFocused(true)}
        onBlurCapture={() => setIsFocused(false)}
        maxLength={maxLength}
        disabled={disabled}
        required={required}
        className={inputClasses}
      />
    );
  };

  return (
    <div className={`relative ${className}`}>
      {/* Label */}
      {label && (
        <div className="flex justify-between items-center mb-2">
          <label className={`text-sm font-medium text-gray-700 ${labelClassName}`}>
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
          {showLength && maxLength && (
            <span className="text-xs text-gray-500">
              {value.length}/{maxLength}
            </span>
          )}
        </div>
      )}

      {/* Input Container */}
      <div className="relative">
        {/* Left Icon */}
        {LeftIcon && typeof LeftIcon === 'function' && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
            {React.createElement(LeftIcon as React.ComponentType<any>, { className: "h-5 w-5 text-gray-400" })}
          </div>
        )}

        {/* Input/Textarea */}
        {renderInput()}

        {/* Right Icon or Password Toggle */}
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          {isPassword ? (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              tabIndex={-1}
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          ) : RightIcon && typeof RightIcon === 'function' ? (
            React.createElement(RightIcon as React.ComponentType<any>, { className: "h-5 w-5 text-gray-400" })
          ) : null}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <p className="text-xs text-red-500 mt-1 ml-1">{error}</p>
      )}

      {/* Helper Text */}
      {helperText && !error && (
        <p className="text-xs text-gray-500 mt-1 ml-1">{helperText}</p>
      )}
    </div>
  );
};

export default Input;

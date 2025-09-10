import { Eye } from "lucide-react";
import React, { useState } from "react";
import Icon from "./Icon";

function CustomInputField({
  label,
  placeholder,
  maxLength,
  name,
  value,
  onChange,
  secureTextEntry,
  error,
  radius,
  bgColor,
  multiline = false,
  className,
  indicatorText,
  isMandatory = false,
  onBlur,
  disabled = false,
  showLength = false,
  leftIconName,
  leftIconStyle,
}) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className={`relative ${className}`}>
      {label && (
        <div className="flex justify-between items-center mb-2">
          <div className="text-sm font-medium text-gray-700">
            {label}
            {isMandatory && <span className="text-red-500"> *</span>}
          </div>
          {showLength && (
            <div className="text-xs text-gray-500">
              {value?.length}/{maxLength}
            </div>
          )}
        </div>
      )}
      <div className="relative flex items-center">
        {leftIconName && (
          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 flex items-center">
            <Icon name={leftIconName} className={leftIconStyle} />
          </span>
        )}
        {multiline ? (
          <textarea
            name={name}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            maxLength={maxLength}
            disabled={disabled}
            onBlur={onBlur}
            className={`w-full ${
              leftIconName ? "pl-10" : "px-4"
            } py-3 placeholder:text-gray-400 placeholder:text-sm border ${
              bgColor ?? "bg-white"
            } 
            ${radius ?? "rounded-2xl"} ${
              error ? "border-red-500" : "border-gray-300"
            } focus:outline-none focus:ring-2 focus:ring-primary ${
              indicatorText ? "pr-24" : ""
            }`}
          />
        ) : (
          <input
            name={name}
            type={secureTextEntry && !showPassword ? "password" : "text"}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            maxLength={maxLength}
            disabled={disabled}
            onBlur={onBlur}
            className={`w-full ${
              leftIconName ? "pl-10" : "px-4"
            } py-3 placeholder:text-gray-400 placeholder:text-sm border ${
              bgColor ?? "bg-white"
            } 
            ${disabled && "cursor-not-allowed"}
            ${radius ?? "rounded-2xl"} ${
              error ? "border-red-500" : "border-gray-300"
            } focus:outline-none focus:ring-2 focus:ring-primary ${
              indicatorText ? "pr-24" : ""
            }`}
          />
        )}
        {secureTextEntry && (
          <button
            className="absolute right-4 top-3 text-gray-400"
            onClick={() => setShowPassword(!showPassword)}
            type="button"
            tabIndex={-1}
          >
            <Eye />
          </button>
        )}
        {indicatorText && (
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-sm font-bold text-gray-500">
            {indicatorText}
          </div>
        )}
      </div>
      {error && <div className="text-xs text-red-500 mt-1 ml-1">{error}</div>}
    </div>
  );
}

export default CustomInputField;

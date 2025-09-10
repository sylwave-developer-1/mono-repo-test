/**
 * Email validation
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Password validation
 */
export const validatePassword = (password: string): {
  isValid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Phone number validation
 */
export const isValidPhoneNumber = (phone: string): boolean => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  const cleaned = phone.replace(/\D/g, '');
  return phoneRegex.test(cleaned) && cleaned.length >= 10;
};

/**
 * URL validation
 */
export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Required field validation
 */
export const isRequired = (value: any): boolean => {
  if (typeof value === 'string') {
    return value.trim().length > 0;
  }
  if (Array.isArray(value)) {
    return value.length > 0;
  }
  return value !== null && value !== undefined;
};

/**
 * Minimum length validation
 */
export const hasMinLength = (value: string, minLength: number): boolean => {
  return value.length >= minLength;
};

/**
 * Maximum length validation
 */
export const hasMaxLength = (value: string, maxLength: number): boolean => {
  return value.length <= maxLength;
};

/**
 * Numeric validation
 */
export const isNumeric = (value: string | number): boolean => {
  return !isNaN(Number(value)) && isFinite(Number(value));
};

/**
 * Integer validation
 */
export const isInteger = (value: string | number): boolean => {
  return Number.isInteger(Number(value));
};

/**
 * Positive number validation
 */
export const isPositive = (value: string | number): boolean => {
  return Number(value) > 0;
};

/**
 * Range validation
 */
export const isInRange = (value: number, min: number, max: number): boolean => {
  return value >= min && value <= max;
};

/**
 * Credit card validation (Luhn algorithm)
 */
export const isValidCreditCard = (cardNumber: string): boolean => {
  const cleaned = cardNumber.replace(/\D/g, '');
  
  if (cleaned.length < 13 || cleaned.length > 19) {
    return false;
  }
  
  let sum = 0;
  let isEven = false;
  
  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i]);
    
    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    
    sum += digit;
    isEven = !isEven;
  }
  
  return sum % 10 === 0;
};

/**
 * Form validation helper
 */
export const validateForm = (data: Record<string, any>, rules: Record<string, any[]>): {
  isValid: boolean;
  errors: Record<string, string[]>;
} => {
  const errors: Record<string, string[]> = {};
  
  Object.keys(rules).forEach(field => {
    const fieldRules = rules[field];
    const fieldValue = data[field];
    const fieldErrors: string[] = [];
    
    fieldRules.forEach(rule => {
      if (typeof rule === 'function') {
        const result = rule(fieldValue);
        if (result !== true) {
          fieldErrors.push(result);
        }
      } else if (typeof rule === 'object') {
        const { validator, message } = rule;
        if (!validator(fieldValue)) {
          fieldErrors.push(message);
        }
      }
    });
    
    if (fieldErrors.length > 0) {
      errors[field] = fieldErrors;
    }
  });
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Common validation rules
 */
export const validationRules = {
  required: (message: string = 'This field is required') => (value: any) => 
    isRequired(value) || message,
  
  email: (message: string = 'Please enter a valid email') => (value: string) => 
    isValidEmail(value) || message,
  
  minLength: (min: number, message?: string) => (value: string) => 
    hasMinLength(value, min) || message || `Must be at least ${min} characters`,
  
  maxLength: (max: number, message?: string) => (value: string) => 
    hasMaxLength(value, max) || message || `Must be no more than ${max} characters`,
  
  numeric: (message: string = 'Must be a number') => (value: any) => 
    isNumeric(value) || message,
  
  positive: (message: string = 'Must be a positive number') => (value: any) => 
    isPositive(value) || message,
  
  phone: (message: string = 'Please enter a valid phone number') => (value: string) => 
    isValidPhoneNumber(value) || message,
  
  url: (message: string = 'Please enter a valid URL') => (value: string) => 
    isValidUrl(value) || message,
};

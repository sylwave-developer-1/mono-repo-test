/**
 * Email validation
 */
export const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};
/**
 * Password validation
 */
export const validatePassword = (password) => {
    const errors = [];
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
export const isValidPhoneNumber = (phone) => {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    const cleaned = phone.replace(/\D/g, '');
    return phoneRegex.test(cleaned) && cleaned.length >= 10;
};
/**
 * URL validation
 */
export const isValidUrl = (url) => {
    try {
        new URL(url);
        return true;
    }
    catch {
        return false;
    }
};
/**
 * Required field validation
 */
export const isRequired = (value) => {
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
export const hasMinLength = (value, minLength) => {
    return value.length >= minLength;
};
/**
 * Maximum length validation
 */
export const hasMaxLength = (value, maxLength) => {
    return value.length <= maxLength;
};
/**
 * Numeric validation
 */
export const isNumeric = (value) => {
    return !isNaN(Number(value)) && isFinite(Number(value));
};
/**
 * Integer validation
 */
export const isInteger = (value) => {
    return Number.isInteger(Number(value));
};
/**
 * Positive number validation
 */
export const isPositive = (value) => {
    return Number(value) > 0;
};
/**
 * Range validation
 */
export const isInRange = (value, min, max) => {
    return value >= min && value <= max;
};
/**
 * Credit card validation (Luhn algorithm)
 */
export const isValidCreditCard = (cardNumber) => {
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
export const validateForm = (data, rules) => {
    const errors = {};
    Object.keys(rules).forEach(field => {
        const fieldRules = rules[field];
        const fieldValue = data[field];
        const fieldErrors = [];
        fieldRules.forEach(rule => {
            if (typeof rule === 'function') {
                const result = rule(fieldValue);
                if (result !== true) {
                    fieldErrors.push(result);
                }
            }
            else if (typeof rule === 'object') {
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
    required: (message = 'This field is required') => (value) => isRequired(value) || message,
    email: (message = 'Please enter a valid email') => (value) => isValidEmail(value) || message,
    minLength: (min, message) => (value) => hasMinLength(value, min) || message || `Must be at least ${min} characters`,
    maxLength: (max, message) => (value) => hasMaxLength(value, max) || message || `Must be no more than ${max} characters`,
    numeric: (message = 'Must be a number') => (value) => isNumeric(value) || message,
    positive: (message = 'Must be a positive number') => (value) => isPositive(value) || message,
    phone: (message = 'Please enter a valid phone number') => (value) => isValidPhoneNumber(value) || message,
    url: (message = 'Please enter a valid URL') => (value) => isValidUrl(value) || message,
};

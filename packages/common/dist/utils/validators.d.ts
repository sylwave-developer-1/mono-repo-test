/**
 * Email validation
 */
export declare const isValidEmail: (email: string) => boolean;
/**
 * Password validation
 */
export declare const validatePassword: (password: string) => {
    isValid: boolean;
    errors: string[];
};
/**
 * Phone number validation
 */
export declare const isValidPhoneNumber: (phone: string) => boolean;
/**
 * URL validation
 */
export declare const isValidUrl: (url: string) => boolean;
/**
 * Required field validation
 */
export declare const isRequired: (value: any) => boolean;
/**
 * Minimum length validation
 */
export declare const hasMinLength: (value: string, minLength: number) => boolean;
/**
 * Maximum length validation
 */
export declare const hasMaxLength: (value: string, maxLength: number) => boolean;
/**
 * Numeric validation
 */
export declare const isNumeric: (value: string | number) => boolean;
/**
 * Integer validation
 */
export declare const isInteger: (value: string | number) => boolean;
/**
 * Positive number validation
 */
export declare const isPositive: (value: string | number) => boolean;
/**
 * Range validation
 */
export declare const isInRange: (value: number, min: number, max: number) => boolean;
/**
 * Credit card validation (Luhn algorithm)
 */
export declare const isValidCreditCard: (cardNumber: string) => boolean;
/**
 * Form validation helper
 */
export declare const validateForm: (data: Record<string, any>, rules: Record<string, any[]>) => {
    isValid: boolean;
    errors: Record<string, string[]>;
};
/**
 * Common validation rules
 */
export declare const validationRules: {
    required: (message?: string) => (value: any) => string | true;
    email: (message?: string) => (value: string) => string | true;
    minLength: (min: number, message?: string) => (value: string) => string | true;
    maxLength: (max: number, message?: string) => (value: string) => string | true;
    numeric: (message?: string) => (value: any) => string | true;
    positive: (message?: string) => (value: any) => string | true;
    phone: (message?: string) => (value: string) => string | true;
    url: (message?: string) => (value: string) => string | true;
};

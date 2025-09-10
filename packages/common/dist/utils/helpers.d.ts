/**
 * Debounce function
 */
export declare const debounce: <T extends (...args: any[]) => any>(func: T, wait: number) => ((...args: Parameters<T>) => void);
/**
 * Throttle function
 */
export declare const throttle: <T extends (...args: any[]) => any>(func: T, limit: number) => ((...args: Parameters<T>) => void);
/**
 * Generate random string
 */
export declare const generateRandomString: (length?: number) => string;
/**
 * Generate random ID
 */
export declare const generateId: () => string;
/**
 * Deep clone object
 */
export declare const deepClone: <T>(obj: T) => T;
/**
 * Check if object is empty
 */
export declare const isEmpty: (value: any) => boolean;
/**
 * Get nested object property safely
 */
export declare const get: (obj: any, path: string, defaultValue?: any) => any;
/**
 * Set nested object property
 */
export declare const set: (obj: any, path: string, value: any) => any;
/**
 * Remove undefined values from object
 */
export declare const removeUndefined: <T extends Record<string, any>>(obj: T) => Partial<T>;
/**
 * Group array by key
 */
export declare const groupBy: <T>(array: T[], key: keyof T) => Record<string, T[]>;
/**
 * Sort array by key
 */
export declare const sortBy: <T>(array: T[], key: keyof T, direction?: "asc" | "desc") => T[];
/**
 * Remove duplicates from array
 */
export declare const unique: <T>(array: T[]) => T[];
/**
 * Chunk array into smaller arrays
 */
export declare const chunk: <T>(array: T[], size: number) => T[][];
/**
 * Sleep function
 */
export declare const sleep: (ms: number) => Promise<void>;
/**
 * Retry function with exponential backoff
 */
export declare const retry: <T>(fn: () => Promise<T>, maxAttempts?: number, delay?: number) => Promise<T>;
/**
 * Class name utility
 */
export declare const cn: (...classes: (string | undefined | null | false)[]) => string;

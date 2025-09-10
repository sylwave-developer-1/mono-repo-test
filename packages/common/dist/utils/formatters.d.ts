/**
 * Date formatting utilities
 */
export declare const formatDate: (date: Date | string | number, format?: "short" | "long" | "relative") => string;
/**
 * Number formatting utilities
 */
export declare const formatNumber: (num: number, options?: {
    compact?: boolean;
    decimals?: number;
    currency?: string;
    percentage?: boolean;
}) => string;
/**
 * Text formatting utilities
 */
export declare const truncateText: (text: string, maxLength: number, suffix?: string) => string;
export declare const capitalizeFirst: (text: string) => string;
export declare const capitalizeWords: (text: string) => string;
export declare const slugify: (text: string) => string;
/**
 * File size formatting
 */
export declare const formatFileSize: (bytes: number) => string;
/**
 * Duration formatting
 */
export declare const formatDuration: (seconds: number) => string;
/**
 * Phone number formatting
 */
export declare const formatPhoneNumber: (phone: string) => string;

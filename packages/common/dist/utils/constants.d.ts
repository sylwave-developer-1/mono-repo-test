/**
 * Common constants used across the application
 */
export declare const API_ENDPOINTS: {
    readonly AUTH: {
        readonly LOGIN: "/auth/login";
        readonly REGISTER: "/auth/register";
        readonly LOGOUT: "/auth/logout";
        readonly REFRESH: "/auth/refresh";
        readonly FORGOT_PASSWORD: "/auth/forgot-password";
        readonly RESET_PASSWORD: "/auth/reset-password";
        readonly VERIFY_EMAIL: "/auth/verify-email";
    };
    readonly USER: {
        readonly PROFILE: "/user/profile";
        readonly UPDATE_PROFILE: "/user/profile";
        readonly CHANGE_PASSWORD: "/user/change-password";
    };
    readonly UPLOAD: {
        readonly IMAGE: "/upload/image";
        readonly VIDEO: "/upload/video";
        readonly DOCUMENT: "/upload/document";
    };
};
export declare const HTTP_STATUS: {
    readonly OK: 200;
    readonly CREATED: 201;
    readonly NO_CONTENT: 204;
    readonly BAD_REQUEST: 400;
    readonly UNAUTHORIZED: 401;
    readonly FORBIDDEN: 403;
    readonly NOT_FOUND: 404;
    readonly CONFLICT: 409;
    readonly UNPROCESSABLE_ENTITY: 422;
    readonly INTERNAL_SERVER_ERROR: 500;
};
export declare const STORAGE_KEYS: {
    readonly ACCESS_TOKEN: "access_token";
    readonly REFRESH_TOKEN: "refresh_token";
    readonly USER_DATA: "user_data";
    readonly THEME: "theme";
    readonly LANGUAGE: "language";
    readonly SIDEBAR_STATE: "sidebar_state";
};
export declare const THEMES: {
    readonly LIGHT: "light";
    readonly DARK: "dark";
    readonly SYSTEM: "system";
};
export declare const LANGUAGES: {
    readonly EN: "en";
    readonly ES: "es";
    readonly FR: "fr";
    readonly DE: "de";
    readonly IT: "it";
    readonly PT: "pt";
    readonly RU: "ru";
    readonly ZH: "zh";
    readonly JA: "ja";
    readonly KO: "ko";
};
export declare const BREAKPOINTS: {
    readonly XS: "xs";
    readonly SM: "sm";
    readonly MD: "md";
    readonly LG: "lg";
    readonly XL: "xl";
    readonly '2XL': "2xl";
};
export declare const FILE_TYPES: {
    readonly IMAGE: readonly ["jpg", "jpeg", "png", "gif", "webp", "svg"];
    readonly VIDEO: readonly ["mp4", "avi", "mov", "wmv", "flv", "webm"];
    readonly AUDIO: readonly ["mp3", "wav", "flac", "aac", "ogg"];
    readonly DOCUMENT: readonly ["pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt"];
    readonly ARCHIVE: readonly ["zip", "rar", "7z", "tar", "gz"];
};
export declare const MAX_FILE_SIZES: {
    readonly IMAGE: number;
    readonly VIDEO: number;
    readonly AUDIO: number;
    readonly DOCUMENT: number;
    readonly ARCHIVE: number;
};
export declare const PAGINATION: {
    readonly DEFAULT_PAGE_SIZE: 10;
    readonly PAGE_SIZE_OPTIONS: readonly [5, 10, 20, 50, 100];
    readonly MAX_PAGE_SIZE: 100;
};
export declare const ANIMATION_DURATION: {
    readonly FAST: 150;
    readonly NORMAL: 300;
    readonly SLOW: 500;
};
export declare const Z_INDEX: {
    readonly DROPDOWN: 1000;
    readonly STICKY: 1020;
    readonly FIXED: 1030;
    readonly MODAL_BACKDROP: 1040;
    readonly MODAL: 1050;
    readonly POPOVER: 1060;
    readonly TOOLTIP: 1070;
    readonly TOAST: 1080;
};
export declare const REGEX_PATTERNS: {
    readonly EMAIL: RegExp;
    readonly PHONE: RegExp;
    readonly URL: RegExp;
    readonly PASSWORD: RegExp;
    readonly USERNAME: RegExp;
    readonly HEX_COLOR: RegExp;
    readonly UUID: RegExp;
};
export declare const DATE_FORMATS: {
    readonly SHORT: "MMM dd, yyyy";
    readonly LONG: "EEEE, MMMM dd, yyyy";
    readonly TIME: "HH:mm";
    readonly DATETIME: "MMM dd, yyyy HH:mm";
    readonly ISO: "yyyy-MM-dd";
    readonly ISO_DATETIME: "yyyy-MM-dd HH:mm:ss";
};
export declare const ERROR_MESSAGES: {
    readonly REQUIRED: "This field is required";
    readonly INVALID_EMAIL: "Please enter a valid email address";
    readonly INVALID_PHONE: "Please enter a valid phone number";
    readonly INVALID_URL: "Please enter a valid URL";
    readonly PASSWORD_TOO_SHORT: "Password must be at least 8 characters long";
    readonly PASSWORD_MISMATCH: "Passwords do not match";
    readonly NETWORK_ERROR: "Network error. Please check your connection.";
    readonly SERVER_ERROR: "Server error. Please try again later.";
    readonly UNAUTHORIZED: "You are not authorized to perform this action";
    readonly FORBIDDEN: "Access denied";
    readonly NOT_FOUND: "Resource not found";
    readonly VALIDATION_ERROR: "Please check your input and try again";
};
export declare const SUCCESS_MESSAGES: {
    readonly SAVED: "Changes saved successfully";
    readonly CREATED: "Created successfully";
    readonly UPDATED: "Updated successfully";
    readonly DELETED: "Deleted successfully";
    readonly SENT: "Sent successfully";
    readonly UPLOADED: "Uploaded successfully";
    readonly LOGGED_IN: "Logged in successfully";
    readonly LOGGED_OUT: "Logged out successfully";
    readonly REGISTERED: "Registered successfully";
    readonly PASSWORD_RESET: "Password reset email sent";
};

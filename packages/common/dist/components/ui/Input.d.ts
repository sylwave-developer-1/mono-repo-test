import React from 'react';
import * as LucideIcons from 'lucide-react';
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
declare const Input: React.FC<InputProps>;
export default Input;

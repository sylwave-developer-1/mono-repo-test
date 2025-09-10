import React from 'react';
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
declare const Checkbox: React.FC<CheckboxProps>;
export default Checkbox;

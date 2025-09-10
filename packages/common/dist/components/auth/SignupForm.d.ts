import React from 'react';
import { AppConfig } from '../../types';
interface SignupFormProps {
    onSubmit?: (data: {
        firstName: string;
        lastName: string;
        email: string;
        password: string;
        confirmPassword: string;
    }) => void;
    loading?: boolean;
    error?: string;
    configFileName?: string;
    config?: AppConfig;
}
declare const SignupForm: React.FC<SignupFormProps>;
export default SignupForm;

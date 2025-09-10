import React from 'react';
import { AppConfig } from '../../types';
interface LoginFormProps {
    onSubmit?: (data: {
        email: string;
        password: string;
    }) => void;
    loading?: boolean;
    error?: string;
    configFileName?: string;
    config?: AppConfig;
}
declare const LoginForm: React.FC<LoginFormProps>;
export default LoginForm;

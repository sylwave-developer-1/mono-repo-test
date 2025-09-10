import React from 'react';
import { AppConfig } from '../types';
interface NavbarProps {
    isAuthenticated?: boolean;
    onLogout?: () => void;
    user?: {
        name?: string;
        email?: string;
    };
    configFileName?: string;
    config?: AppConfig;
}
declare const Navbar: React.FC<NavbarProps>;
export default Navbar;

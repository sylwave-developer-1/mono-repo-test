import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
const Modal = ({ isOpen, onClose, title, children, size = 'md', showCloseButton = true, closeOnOverlayClick = true, closeOnEscape = true, className = '', overlayClassName = '', contentClassName = '', }) => {
    const sizeClasses = {
        sm: 'max-w-md',
        md: 'max-w-lg',
        lg: 'max-w-2xl',
        xl: 'max-w-4xl',
        full: 'max-w-full mx-4',
    };
    // Handle escape key
    useEffect(() => {
        if (!closeOnEscape || !isOpen)
            return;
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose, closeOnEscape]);
    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        }
        else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);
    const handleOverlayClick = (e) => {
        if (closeOnOverlayClick && e.target === e.currentTarget) {
            onClose();
        }
    };
    return (_jsx(AnimatePresence, { children: isOpen && (_jsxs("div", { className: `fixed inset-0 z-50 flex items-center justify-center p-4 ${overlayClassName}`, children: [_jsx(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.2 }, className: "absolute inset-0 bg-black bg-opacity-50", onClick: handleOverlayClick }), _jsxs(motion.div, { initial: { opacity: 0, scale: 0.95, y: 20 }, animate: { opacity: 1, scale: 1, y: 0 }, exit: { opacity: 0, scale: 0.95, y: 20 }, transition: { duration: 0.2 }, className: `relative bg-white rounded-lg shadow-xl w-full ${sizeClasses[size]} ${className}`, children: [(title || showCloseButton) && (_jsxs("div", { className: "flex items-center justify-between p-6 border-b border-gray-200", children: [title && (_jsx("h3", { className: "text-lg font-semibold text-gray-900", children: title })), showCloseButton && (_jsx("button", { onClick: onClose, className: "ml-auto p-2 text-gray-400 hover:text-gray-600 transition-colors", children: _jsx(X, { className: "h-4 w-4" }) }))] })), _jsx("div", { className: `p-6 ${contentClassName}`, children: children })] })] })) }));
};
export default Modal;

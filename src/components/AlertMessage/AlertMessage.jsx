import React from 'react';
import './AlertMessage.css';

const IconCheck = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);

const IconClose = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

export const AlertMessage = ({ message = "Alert Message", variant = "success", backgroundColor }) => {
    const customStyle = backgroundColor ? { backgroundColor } : {};
    
    return (
        <div className={`alert-box alert-${variant}`} style={customStyle}>
            <div className="alert-icon">
                {variant === 'success' ? <IconCheck /> : <IconClose />}
            </div>
            <span className="alert-text">{message}</span>
        </div>
    );
};

export default AlertMessage;
import React, { useState } from 'react';
import './Badge.css';

export const Badge = ({ count, variant = 'default', disabled = false }) => {
    const [isPressed, setIsPressed] = useState(false);

    const handleClick = () => {
        if (!disabled && variant === 'default') {
            setIsPressed(prev => !prev);
        }
    };

    const computedVariant = (variant === 'default' && isPressed)
        ? 'pressed'
        : variant;

    const variantClass = disabled ? 'badge-disabled' : `badge-${computedVariant}`;

    const showCount = count !== undefined && count !== null && !(variant === 'default' && isPressed);

    return (
        <button
            className={`badge-wrapper ${variantClass}`}
            disabled={disabled}
            onClick={handleClick}
            aria-pressed={variant === 'default' ? isPressed : undefined}
        >
            {}
            <svg
                className="badge-icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <polyline points="2,4 12,13 22,4" />
            </svg>

            {}
            {showCount && (
                <span className="badge-count">{count}</span>
            )}
        </button>
    );
};

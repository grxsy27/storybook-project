import React from "react";
import './Ghost.css';

export const Ghost = ({
    size = 'medium',
    label,
    disabled = false,
    ...props
}) => {
    return (
        <button
            type="button"
            disabled={disabled}
            className={[
                'storybook-Ghost',
                `storybook-Ghost--${size}`,
                disabled ? 'storybook-Ghost--Disabled' : '',
            ]
                .filter(Boolean)
                .join(' ')}
            {...props}
        >
            {label}
        </button>
    )
}

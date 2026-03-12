import React from 'react';
import './Button.css';

export const Button = ({
    primary = false,
    ghost = false,
    pill = false,
    size = 'medium',
    backgroundColor,
    label,
    disabled = false,
    ...props
}) => {
    const mode = ghost
        ? 'storybook-Button--Ghost'
        : pill
            ? 'storybook-Button--Pill'
            : primary
                ? 'storybook-Button--Primary'
                : 'storybook-Button--Secondary';

    return (
        <button
            type="button"
            disabled={disabled}
            className={[
                'storybook-Button',
                `storybook-Button--${size}`,
                mode,
                disabled && 'storybook-Button--Disabled',
            ]
                .filter(Boolean)
                .join(' ')}
            {...props}
        >
            {label}
        </button>
    );
};

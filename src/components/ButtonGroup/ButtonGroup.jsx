import React from 'react';
import './ButtonGroup.css';

export const ButtonGroup = ({
    options = [],
    variant = 'primary',
    direction = 'horizontal',
    onChange,
    name,
    ...props
}) => {
    const groupClass = [
        'storybook-button-group',
        `storybook-button-group--${direction}`,
        `storybook-button-group--${variant}`,
    ].join(' ');

    return (
        <div
            className={groupClass}
            role="group"
            aria-label={name}
            {...props}
        >
            {options.map((option) => (
                <button
                    key={option.value}
                    type="button"
                    className="storybook-button-group__btn"
                    disabled={option.disabled || false}
                    onClick={() => onChange && onChange(option.value)}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
};
import React from "react";
import './Chip.css';

export const Chip = ({ label = 'Chip', variant = 'primary', disabled = false }) => {
    return (
        <button

            className={[
                'storybook-chip',
                `storybook-chip--${variant}`,
                disabled ? 'storybook-chip--disabled' : '',
            ].join(' ').trim()}

            disabled={disabled}
        >
            {label}
        </button>
    );
};
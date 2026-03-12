import React from "react";
import './Chip.css';

export const Chip = ({ label = 'Chip', variant = 'primary', disabled = false }) => {
    return (
        <button
            // Base class + variant class + disabled class — all properly namespaced
            className={[
                'storybook-chip',
                `storybook-chip--${variant}`,
                disabled ? 'storybook-chip--disabled' : '',
            ].join(' ').trim()}

            // Native disabled attribute — makes :disabled CSS pseudo-class work
            disabled={disabled}
        >
            {label}
        </button>
    );
};
import React from 'react';
import './ButIcon.css';

// Trash bin SVG icon — uses currentColor so button CSS controls the color
const TrashIcon = () => (
    <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        {/* Lid handle */}
        <path d="M9 3h6a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2Z" />
        {/* Lid bar */}
        <path d="M4 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2Z" />
        {/* Bin body */}
        <path d="M6 9h12l-1.2 11.4A1 1 0 0 1 15.8 21H8.2a1 1 0 0 1-1-.6L6 9Z" />
    </svg>
);

export const ButIcon = ({ label = 'DELETE', variant = 'primary', disabled = false }) => {
    return (
        <button
            className={[
                'storybook-buticon',
                `storybook-buticon--${variant}`,
                disabled ? 'storybook-buticon--disabled' : '',
            ].join(' ').trim()}
            disabled={disabled}
            aria-disabled={disabled}
        >
            {/* Trash icon on the left */}
            <TrashIcon />

            {/* Button label text */}
            <span>{label}</span>
        </button>
    );
};
import React from 'react';
import './Icon.css';

export const Icon = ({ disabled }) => {
    return (
        // Wrapper div — applies 'icon--disabled' class when disabled prop is true
        <div className={`storybook-icon${disabled ? ' storybook-icon--disabled' : ''}`}>

            {/* Recycle bin SVG — fill="currentColor" lets CSS control the color */}
            <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Lid handle — small rectangle at the top center */}
                <path d="M9 3h6a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2Z" />

                {/* Lid bar — full-width horizontal bar */}
                <path d="M4 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2Z" />

                {/* Bin body — trapezoid that narrows toward the bottom */}
                <path d="M6 9h12l-1.2 11.4A1 1 0 0 1 15.8 21H8.2a1 1 0 0 1-1-.6L6 9Z" />

                {/* Left line detail inside the bin */}
                <path d="M10 11.5v6a.75.75 0 0 1-1.5 0v-6a.75.75 0 0 1 1.5 0Z" fill="white" />

                {/* Center line detail inside the bin */}
                <path d="M12.75 11.5v6a.75.75 0 0 1-1.5 0v-6a.75.75 0 0 1 1.5 0Z" fill="white" />

                {/* Right line detail inside the bin */}
                <path d="M15.5 11.5v6a.75.75 0 0 1-1.5 0v-6a.75.75 0 0 1 1.5 0Z" fill="white" />
            </svg>
        </div>
    );
};
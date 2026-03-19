import React from 'react';
import './Icon.css';

export const Icon = ({ disabled }) => {
    return (

        <div className={`storybook-icon${disabled ? ' storybook-icon--disabled' : ''}`}>

            {}
            <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
            >
                {}
                <path d="M9 3h6a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2Z" />

                {}
                <path d="M4 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2Z" />

                {}
                <path d="M6 9h12l-1.2 11.4A1 1 0 0 1 15.8 21H8.2a1 1 0 0 1-1-.6L6 9Z" />

                {}
                <path d="M10 11.5v6a.75.75 0 0 1-1.5 0v-6a.75.75 0 0 1 1.5 0Z" fill="white" />

                {}
                <path d="M12.75 11.5v6a.75.75 0 0 1-1.5 0v-6a.75.75 0 0 1 1.5 0Z" fill="white" />

                {}
                <path d="M15.5 11.5v6a.75.75 0 0 1-1.5 0v-6a.75.75 0 0 1 1.5 0Z" fill="white" />
            </svg>
        </div>
    );
};
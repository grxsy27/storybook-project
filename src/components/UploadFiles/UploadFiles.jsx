import React, { useRef } from 'react';
import './UploadFiles.css';

// Upload SVG icon
const UploadIcon = () => (
    <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
);

export const UploadFiles = ({ 
    label = 'UPLOAD FILES', 
    variant = 'primary', 
    disabled = false,
    onFileSelect,
    accept = "*",
    multiple = false
}) => {
    const fileInputRef = useRef(null);

    const handleClick = () => {
        if (!disabled && fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleFileChange = (event) => {
        const files = event.target.files;
        if (onFileSelect && files.length > 0) {
            onFileSelect(multiple ? files : files[0]);
        }
    };

    return (
        <>
            <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                accept={accept}
                multiple={multiple}
                onChange={handleFileChange}
            />
            <button
                className={[
                    'storybook-upload',
                    `storybook-upload--${variant}`,
                    disabled ? 'storybook-upload--disabled' : '',
                ].join(' ').trim()}
                disabled={disabled}
                onClick={handleClick}
                aria-disabled={disabled}
            >
                <UploadIcon />
                <span>{label}</span>
            </button>
        </>
    );
};
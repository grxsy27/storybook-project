import React, { useState } from "react";
import './Accordion.css';

// Chevron SVG — rotated via CSS to point up or down
const ChevronIcon = () => (
    <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <polyline points="18 15 12 9 6 15" />
    </svg>
);

export const Accordion = ({
    title = 'Accordion title',
    content = 'Accordion content',
    defaultOpen = false,
    disabled = false,
}) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    const handleToggle = () => {
        if (!disabled) setIsOpen((prev) => !prev);
    };

    // Support content as a string or array of strings
    const contentItems = Array.isArray(content) ? content : [content];

    return (
        <div className={`storybook-accordion${disabled ? ' storybook-accordion--disabled' : ''}`}>

            {/* Header row: title on the left, chevron on the right */}
            <button
                className="storybook-accordion__header"
                onClick={handleToggle}
                disabled={disabled}
                aria-expanded={isOpen}
            >
                <span className="storybook-accordion__title">{title}</span>

                <span className={`storybook-accordion__chevron${isOpen ? ' storybook-accordion__chevron--open' : ''}`}>
                    <ChevronIcon />
                </span>
            </button>

            {/* Content — only rendered when isOpen is true */}
            {isOpen && (
                <div className="storybook-accordion__content">
                    {contentItems.map((item, index) => (
                        <p key={index} className="storybook-accordion__content-item">{item}</p>
                    ))}
                </div>
            )}

            {/* Divider line at the bottom of each item */}
            <hr className="storybook-accordion__divider" />
        </div>
    );
};
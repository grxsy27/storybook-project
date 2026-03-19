import React, { useState } from "react";
import './Accordion.css';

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

    const contentItems = Array.isArray(content) ? content : [content];

    return (
        <div className={`storybook-accordion${disabled ? ' storybook-accordion--disabled' : ''}`}>

            {}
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

            {}
            {isOpen && (
                <div className="storybook-accordion__content">
                    {contentItems.map((item, index) => (
                        <p key={index} className="storybook-accordion__content-item">{item}</p>
                    ))}
                </div>
            )}

            {}
            <hr className="storybook-accordion__divider" />
        </div>
    );
};
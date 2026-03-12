import React, { useState, useRef, useEffect } from "react";
import "./Dropdown.css";

export const Dropdown = ({
    label = "LABEL",
    options = [],
    variant = "primary",
    disabled = false,
    defaultOpen = false,
    rounded = false,
}) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const ref = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const toggle = () => {
        if (!disabled) setIsOpen((prev) => !prev);
    };

    const variantClass = variant === "secondary"
        ? "storybook-dropdown--secondary"
        : "storybook-dropdown--primary";

    const stateClass = disabled
        ? "storybook-dropdown--disabled"
        : isOpen
            ? "storybook-dropdown--open"
            : "";
            
    const roundedClass = rounded ? "storybook-dropdown--rounded" : "";

    return (
        <div
            className={`storybook-dropdown ${variantClass} ${stateClass} ${roundedClass}`}
            ref={ref}
        >
            <button
                className="storybook-dropdown__trigger"
                onClick={toggle}
                disabled={disabled}
                type="button"
            >
                <span className="storybook-dropdown__label">{label}</span>
                <span className="storybook-dropdown__divider" />
                <span className="storybook-dropdown__chevron">
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <polyline points="6 9 12 15 18 9" />
                    </svg>
                </span>
            </button>

            {isOpen && !disabled && (
                <ul className="storybook-dropdown__menu">
                    {options.map((opt, idx) => (
                        <li key={idx} className="storybook-dropdown__item">
                            {opt.label || opt}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
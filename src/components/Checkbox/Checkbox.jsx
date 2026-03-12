import React, { useState, useEffect, useRef } from 'react';
import './Checkbox.css';

export const Checkbox = ({
    checked: initialChecked = false,
    indeterminate = false,
    disabled = false,
    label = '',
    onChange,
    ...props
}) => {
    const inputRef = useRef(null);
    const [isChecked, setIsChecked] = useState(initialChecked);
    const [isPressed, setIsPressed] = useState(false);

    // Sync internal state when the `checked` prop changes externally
    // (e.g. Storybook controls panel toggling the boolean)
    useEffect(() => {
        setIsChecked(initialChecked);
    }, [initialChecked]);

    // The indeterminate state can only be set via the DOM property, not via HTML attribute
    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.indeterminate = indeterminate;
        }
    }, [indeterminate]);

    const handleClick = () => {
        if (disabled) return;
        setIsChecked(prev => {
            const next = !prev;
            if (onChange) onChange(next);
            return next;
        });
    };

    const handleMouseDown = () => {
        if (!disabled) setIsPressed(true);
    };

    const handleMouseUp = () => {
        setIsPressed(false);
    };

    const input = (
        <input
            ref={inputRef}
            type="checkbox"
            readOnly
            checked={isChecked}
            disabled={disabled}
            className={[
                'storybook-Checkbox',
                isChecked && 'storybook-Checkbox--Checked',
                indeterminate && !isChecked && 'storybook-Checkbox--Indeterminate',
                disabled && 'storybook-Checkbox--Disabled',
                isPressed && isChecked && 'storybook-Checkbox--Pressed',
            ]
                .filter(Boolean)
                .join(' ')}
            onClick={handleClick}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            {...props}
        />
    );

    if (label) {
        return (
            <label className={[
                'storybook-Checkbox-Wrapper',
                disabled && 'storybook-Checkbox-Wrapper--Disabled',
            ].filter(Boolean).join(' ')}>
                {input}
                <span className="storybook-Checkbox-Label">{label}</span>
            </label>
        );
    }

    return input;
};

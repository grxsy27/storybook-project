import React, { useState, useEffect } from 'react';
import './Switch.css';

export const Switch = ({
    checked = false,
    disabled = false,
    label = '',
    size = 'medium',
    onChange,
    ...props
}) => {
    const [isChecked, setIsChecked] = useState(checked);
    const [isPressed, setIsPressed] = useState(false);

    useEffect(() => {
        setIsChecked(checked);
    }, [checked]);

    const handleChange = (e) => {
        if (disabled) return;
        const next = e.target.checked;
        setIsChecked(next);
        if (onChange) onChange(next);
    };

    const handleMouseDown = () => {
        if (!disabled) setIsPressed(true);
    };

    const handleMouseUp = () => {
        setIsPressed(false);
    };

    const switchElement = (
        <label className={[
            'storybook-Switch',
            `storybook-Switch--${size}`,
            disabled && 'storybook-Switch--Disabled',
            isPressed && isChecked && 'storybook-Switch--Pressed',
        ]
            .filter(Boolean)
            .join(' ')}>
            <input
                type="checkbox"
                checked={isChecked}
                disabled={disabled}
                onChange={handleChange}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                {...props}
            />
            <span className="storybook-Switch-Thumb"></span>
        </label>
    );

    if (label && label.trim() !== '') {
        return (
            <div className="storybook-Switch-Wrapper">
                {switchElement}
                <span className="storybook-Switch-Label">{label}</span>
            </div>
        );
    }

    return switchElement;
};

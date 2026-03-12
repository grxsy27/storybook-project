import React, { useState, useEffect } from 'react';
import './Radio.css';

export const Radio = ({
    checked = false,
    disabled = false,
    label = '',
    onChange,
    ...props
}) => {
    const [isChecked, setIsChecked] = useState(checked);
    const [isPressed, setIsPressed] = useState(false);

    useEffect(() => {
        setIsChecked(checked);
    }, [checked]);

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

    const radioElement = (
        <span className={[
            'storybook-Radio',
            disabled && 'storybook-Radio--Disabled',
            isPressed && !disabled && 'storybook-Radio--Pressed',
        ]
            .filter(Boolean)
            .join(' ')}>
            <input
                type="radio"
                checked={isChecked}
                disabled={disabled}
                onClick={handleClick}
                onChange={() => { }}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                {...props}
            />
            <span className="storybook-Radio-Thumb"></span>
        </span>
    );

    if (label && label.trim() !== '') {
        return (
            <label className="storybook-Radio-Wrapper">
                {radioElement}
                <span className="storybook-Radio-Label">{label}</span>
            </label>
        );
    }

    return (
        <label className="storybook-Radio-Wrapper" style={{ display: 'inline-flex', gap: 0 }}>
            {radioElement}
        </label>
    );
};

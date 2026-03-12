import React, { useState } from 'react';
import './Stack.css';

const StackItem = ({
    checked = false,
    disabled = false,
    label = '',
    name,
    value,
    onChange,
    ...props
}) => {
    const [isPressed, setIsPressed] = useState(false);

    return (
        <label className={[
            'storybook-Stack-Item',
            disabled && 'storybook-Stack-Item--Disabled',
        ].filter(Boolean).join(' ')}>
            <input
                type="radio"
                name={name}
                value={value}
                checked={checked}
                disabled={disabled}
                onChange={() => onChange(value)}
                onMouseDown={() => !disabled && setIsPressed(true)}
                onMouseUp={() => setIsPressed(false)}
                onMouseLeave={() => setIsPressed(false)}
                {...props}
            />
            <span className={[
                'storybook-Stack-Thumb',
                isPressed && !disabled && 'storybook-Stack-Thumb--Pressed',
            ].filter(Boolean).join(' ')} />
            {label && <span className="storybook-Stack-Label">{label}</span>}
        </label>
    );
};

export const Stack = ({
    options = [],
    name,
    defaultValue,
    direction = 'vertical',
    onChange,
}) => {
    const [selectedValue, setSelectedValue] = useState(defaultValue);

    const handleRadioChange = (value) => {
        setSelectedValue(value);
        if (onChange) onChange(value);
    };

    return (
        <div className={`storybook-Stack storybook-Stack--${direction}`}>
            {options.map((option) => (
                <StackItem
                    key={option.value}
                    name={name}
                    label={option.label}
                    value={option.value}
                    checked={selectedValue === option.value}
                    disabled={option.disabled}
                    onChange={handleRadioChange}
                />
            ))}
        </div>
    );
};
import React, { useState, useEffect } from 'react';
import './RadioGroup.css';

const Radio = ({
    checked = false,
    disabled = false,
    label = '',
    name,
    value,
    onChange,
    ...props
}) => {
    const [isPressed, setIsPressed] = useState(false);

    const radioElement = (
        <span className={[
            'storybook-Radio',
            disabled && 'storybook-Radio--Disabled',
            isPressed && !disabled && 'storybook-Radio--Pressed',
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
            <span className="storybook-Radio-Thumb"></span>
        </span>
    );

    return (
        <label className="storybook-Radio-Wrapper">
            {radioElement}
            {label && <span className="storybook-Radio-Label">{label}</span>}
        </label>
    );
};

export const RadioGroup = ({ 
    options = [], 
    name, 
    defaultValue, 
    direction = 'vertical', 
    onChange 
}) => {
    const [selectedValue, setSelectedValue] = useState(defaultValue);

    const handleRadioChange = (value) => {
        setSelectedValue(value);
        if (onChange) onChange(value);
    };

    return (
        <div className={`storybook-RadioGroup storybook-RadioGroup--${direction}`}>
            {options.map((option) => (
                <Radio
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
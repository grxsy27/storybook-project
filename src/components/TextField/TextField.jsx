import React from 'react';
import './TextField.css';

export const TextField = ({
    label = 'LABEL',
    placeholder = 'Text field data',
    value,
    size = 'medium',
    disabled = false,
    onChange,
}) => {
    return (
        <div className={`textfield-wrapper textfield-${size}`}>
            {label && (
                <span className="textfield-label">{label}</span>
            )}
            <input
                className="textfield-input"
                type="text"
                placeholder={placeholder}
                defaultValue={value}
                disabled={disabled}
                onChange={onChange}
            />
        </div>
    );
};

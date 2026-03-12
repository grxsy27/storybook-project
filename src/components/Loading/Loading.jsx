import React from 'react';
import './Loading.css';

export const Loading = ({ size = 64, strokeWidth = 6, color = '#33ccff', trackColor = '#e2e2e2' }) => {
    const radius = 20;
    const circumference = 2 * Math.PI * radius;
    const dashOffset = circumference * 0.75; // shows ~75% arc

    return (
        <div className="loading-container" style={{ width: size, height: size }}>
            <svg viewBox="0 0 50 50" className="loading-svg">
                {/* Background track */}
                <circle
                    className="loading-track"
                    cx="25"
                    cy="25"
                    r={radius}
                    strokeWidth={strokeWidth}
                    stroke={trackColor}
                />
                {/* Spinning arc */}
                <circle
                    className="loading-indicator"
                    cx="25"
                    cy="25"
                    r={radius}
                    strokeWidth={strokeWidth}
                    stroke={color}
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                />
            </svg>
        </div>
    );
};

export default Loading;
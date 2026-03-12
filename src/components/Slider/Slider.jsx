import React from "react";
import "./Slider.css";

export const Slider = ({ value = 0, color = "default", min = 0, max = 100, onChange }) => {
    const percentage = ((value - min) / (max - min)) * 100;

    return (
        <div className={`slider-wrapper slider--${color}`}>
            <div className="slider-track-container">
                <div
                    className="slider-fill"
                    style={{ width: `${percentage}%` }}
                />
                <div
                    className="slider-thumb"
                    style={{ left: `calc(${percentage}% - 18px)` }}
                />
                <input
                    type="range"
                    className="slider-input"
                    min={min}
                    max={max}
                    value={value}
                    onChange={(e) => onChange && onChange(Number(e.target.value))}
                />
            </div>
        </div>
    );
};
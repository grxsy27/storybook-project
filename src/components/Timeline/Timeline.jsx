import React from 'react';
import './Timeline.css';

export const Timeline = ({
    items = [
        { label: 'TEXT HERE' },
        { label: 'TEXT HERE' },
        { label: 'TEXT HERE' },
        { label: 'TEXT HERE' },
    ],
    variant = 'inactive',
}) => {
    const isActive = variant === 'active';

    return (
        <div className="timeline">
            {items.map((item, index) => (
                <div key={index} className="timeline__entry">
                    <div className="timeline__track">
                        <div className={`timeline__dot ${isActive ? 'timeline__dot--active' : 'timeline__dot--inactive'}`} />
                        {index < items.length - 1 && (
                            <div className="timeline__line" />
                        )}
                    </div>
                    <span className={`timeline__label ${isActive ? 'timeline__label--active' : 'timeline__label--inactive'}`}>
                        {item.label}
                    </span>
                </div>
            ))}
        </div>
    );
};

export default Timeline;

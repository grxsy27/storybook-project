import React from 'react';
import './Card.css';

export const Card = ({
    title = 'Text Here',
    subtitle = 'Text',
    body = 'Hereeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    variant = 'filled',
    size = 'medium',
    imageAlt = 'Image placeholder',
}) => {
    return (
        <div className={`card card--${variant} card--size-${size}`}>
            <div className={`card-image card-image--${variant}`}>
                <span className="card-image-alt">{imageAlt}</span>
            </div>
            <div className="card-body">
                <h2 className="card-title">{title}</h2>
                <p className="card-subtitle">{subtitle}</p>
                <p className="card-text">{body}</p>
            </div>
        </div>
    );
};

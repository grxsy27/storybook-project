import React, { useState } from 'react';
import './BottomNav.css';

export const BottomNav = ({
    variant = 'primary',
    navLinks = ['Label 1', 'Label 2', 'Label 3', 'Label 4'],
    defaultActive = 0,
}) => {
    const [activeIndex, setActiveIndex] = useState(defaultActive);

    return (
        <nav className={`bottom-nav bottom-nav--${variant}`}>
            <ul className="bottom-nav__list">
                {navLinks.map((link, i) => (
                    <li key={i} className="bottom-nav__item">
                        <button
                            className={`bottom-nav__tab${activeIndex === i ? ' bottom-nav__tab--active' : ''}`}
                            onClick={() => setActiveIndex(i)}
                            type="button"
                        >
                            {link}
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

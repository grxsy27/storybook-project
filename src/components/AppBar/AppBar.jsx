import React from 'react';
import './AppBar.css';

export const AppBar = ({
    variant = 'primary',
    rounded = false,
    navLinks = ['Online Booking', 'New Travel Request', 'New Expense Report'],
    logoSrc = '',
    logoAlt = 'Logo',
    logoText = 'COMBTAS',
    logoSub = 'Business Travel Software',
}) => {
    const classes = [
        'appbar',
        `appbar--${variant}`,
        rounded ? 'appbar--rounded' : '',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <nav className={classes}>
            {/* Logo area — shows image if logoSrc is provided, otherwise text */}
            <div className="appbar__logo">
                {logoSrc ? (
                    <img
                        className="appbar__logo-img"
                        src={logoSrc}
                        alt={logoAlt}
                    />
                ) : (
                    <>
                        <span className="appbar__logo-text">{logoText}</span>
                        <span className="appbar__logo-sub">{logoSub}</span>
                    </>
                )}
            </div>

            {/* Nav links */}
            <ul className="appbar__nav">
                {navLinks.map((link, i) => (
                    <li key={i} className="appbar__nav-item">
                        {link}
                    </li>
                ))}
            </ul>

            {/* Hamburger icon */}
            <button className="appbar__menu-btn" aria-label="Open menu">
                <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                >
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
            </button>
        </nav>
    );
};
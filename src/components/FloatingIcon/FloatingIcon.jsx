import React, { useState, useRef, useEffect } from 'react';
import './FloatingIcon.css';

/* ── Built-in icon set ─────────────────────────────────────────── */
const UploadIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
);

const PrintIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="6 9 6 2 18 2 18 9" />
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <rect x="6" y="14" width="12" height="8" />
    </svg>
);

const SaveIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
        <polyline points="17 21 17 13 7 13 7 21" />
        <polyline points="7 3 7 8 15 8" />
    </svg>
);

const LayersIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
    </svg>
);

const ICONS = { upload: UploadIcon, print: PrintIcon, save: SaveIcon, layers: LayersIcon };

/* ── FloatingIcon Component ────────────────────────────────────── */
export const FloatingIcon = ({
    options = [],
    disabled = false,
    defaultOpen = false,
}) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const ref = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggle = () => {
        if (!disabled) setIsOpen(prev => !prev);
    };

    return (
        <div className="fi-container" ref={ref}>
            {/* Action stack — slides up when open */}
            <div className={`fi-actions ${isOpen ? 'fi-actions--open' : ''}`}>
                {options.map((opt, i) => {
                    const Icon = typeof opt.icon === 'string' ? ICONS[opt.icon] : null;
                    return (
                        <div
                            key={i}
                            className="fi-action-item"
                            style={{
                                transitionDelay: isOpen
                                    ? `${i * 45}ms`
                                    : `${(options.length - 1 - i) * 45}ms`,
                            }}
                        >
                            {opt.label && (
                                <span className="fi-action-label">{opt.label}</span>
                            )}
                            <button
                                className="fi-action-btn"
                                onClick={opt.onClick}
                                title={opt.label}
                                disabled={disabled}
                            >
                                {Icon ? <Icon /> : opt.icon}
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* Main FAB toggle */}
            <button
                className={`fi-fab ${isOpen ? 'fi-fab--open' : ''} ${disabled ? 'fi-fab--disabled' : ''}`}
                onClick={toggle}
                disabled={disabled}
                aria-expanded={isOpen}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
                <span className="fi-fab-icon fi-fab-icon--plus">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <line x1="10" y1="3" x2="10" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </span>
                <span className="fi-fab-icon fi-fab-icon--close">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <line x1="5" y1="5" x2="15" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <line x1="15" y1="5" x2="5" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </span>
            </button>
        </div>
    );
};

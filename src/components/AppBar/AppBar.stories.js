import React from 'react';
import { AppBar } from './AppBar';

export default {
    title: 'Surface/AppBar',
    component: AppBar,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: { type: 'select' },
            options: ['primary', 'secondary'],
            description: 'Visual style — primary (white) or secondary (navy)',
            table: { category: 'Appearance' },
        },
        rounded: {
            control: 'boolean',
            description: 'Adds rounded corners to the app bar',
            table: { category: 'Appearance' },
        },
        navLinks: {
            control: 'object',
            description: 'Array of navigation link labels',
            table: { category: 'Navigation' },
        },
        logoSrc: {
            control: 'text',
            description: 'URL of a logo image — when set, replaces the text logo with this image',
            table: { category: 'Logo' },
        },
        logoAlt: {
            control: 'text',
            description: 'Alt text for the logo image (used when logoSrc is set)',
            table: { category: 'Logo' },
        },
        logoText: {
            control: 'text',
            description: 'Main logo text (used when no logoSrc image is provided)',
            table: { category: 'Logo' },
        },
        logoSub: {
            control: 'text',
            description: 'Subtitle below the logo text (used when no logoSrc image is provided)',
            table: { category: 'Logo' },
        },
    },
};

const defaultLinks = ['Online Booking', 'New Travel Request', 'New Expense Report'];

/* ── INDIVIDUAL STORIES ──────────────────────────────── */

export const PrimaryFlat = {
    name: 'Primary / Flat',
    args: {
        variant: 'primary',
        rounded: false,
        navLinks: defaultLinks,
        logoSrc: '',
        logoAlt: 'Logo',
        logoText: 'COMBTAS',
        logoSub: 'Business Travel Software',
    },
};

export const PrimaryRounded = {
    name: 'Primary / Rounded',
    args: {
        variant: 'primary',
        rounded: true,
        navLinks: defaultLinks,
        logoSrc: '',
        logoAlt: 'Logo',
        logoText: 'COMBTAS',
        logoSub: 'Business Travel Software',
    },
};

export const SecondaryFlat = {
    name: 'Secondary / Flat',
    args: {
        variant: 'secondary',
        rounded: false,
        navLinks: defaultLinks,
        logoSrc: '',
        logoAlt: 'Logo',
        logoText: 'COMBTAS',
        logoSub: 'Business Travel Software',
    },
};

export const SecondaryRounded = {
    name: 'Secondary / Rounded',
    args: {
        variant: 'secondary',
        rounded: true,
        navLinks: defaultLinks,
        logoSrc: '',
        logoAlt: 'Logo',
        logoText: 'COMBTAS',
        logoSub: 'Business Travel Software',
    },
};

/* ── PREVIEW — all four stacked inside purple dashed box ─ */
export const Preview = {
    render: () =>
        React.createElement(
            'div',
            {
                style: {
                    border: '2px dashed #a855f7',
                    borderRadius: '12px',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    background: '#ffffff',
                    maxWidth: '960px',
                },
            },
            React.createElement(AppBar, { variant: 'primary',   rounded: false, navLinks: defaultLinks, logoText: 'COMBTAS', logoSub: 'Business Travel Software' }),
            React.createElement(AppBar, { variant: 'secondary', rounded: false, navLinks: defaultLinks, logoText: 'COMBTAS', logoSub: 'Business Travel Software' }),
            React.createElement(AppBar, { variant: 'primary',   rounded: true,  navLinks: defaultLinks, logoText: 'COMBTAS', logoSub: 'Business Travel Software' }),
            React.createElement(AppBar, { variant: 'secondary', rounded: true,  navLinks: defaultLinks, logoText: 'COMBTAS', logoSub: 'Business Travel Software' })
        ),
};
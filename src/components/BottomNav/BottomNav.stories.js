import React from 'react';
import { BottomNav } from './BottomNav';

export default {
    title: 'Surface/BottomNav',
    component: BottomNav,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: { type: 'select' },
            options: ['primary', 'secondary'],
            description: 'Visual style — primary (white bar) or secondary (navy bar)',
        },
        navLinks: {
            control: 'object',
            description: 'Array of tab label strings',
        },
        defaultActive: {
            control: 'number',
            description: 'Index of the initially active tab (0-based)',
        },
    },
};

const defaultLinks = ['Tab 1', 'Tab 2', 'Tab 3', 'Tab 4'];

/* ── INDIVIDUAL STORIES ──────────────────────────────── */

export const Primary = {
    name: 'Primary',
    args: {
        variant: 'primary',
        navLinks: defaultLinks,
        defaultActive: 0,
    },
};

export const Secondary = {
    name: 'Secondary',
    args: {
        variant: 'secondary',
        navLinks: defaultLinks,
        defaultActive: 0,
    },
};

/* ── PREVIEW — both variants in purple dashed box ─────── */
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
                    background: '#f8f8f8',
                    maxWidth: '680px',
                },
            },
            React.createElement(BottomNav, {
                variant: 'primary',
                navLinks: defaultLinks,
                defaultActive: 0,
            }),
            React.createElement(BottomNav, {
                variant: 'secondary',
                navLinks: defaultLinks,
                defaultActive: 0,
            })
        ),
};
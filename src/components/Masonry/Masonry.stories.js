import React from 'react';
import { Masonry } from './Masonry';

export default {
    title: 'Layout/Masonry',
    component: Masonry,
    tags: ['autodocs'],
    parameters: {
        layout: 'padded',
        backgrounds: {
            default: 'dark',
            values: [
                { name: 'dark', value: '#1a3344' },
                { name: 'light', value: '#f0f4f7' },
            ],
        },
    },
    argTypes: {
        columns: {
            control: { type: 'range', min: 1, max: 6, step: 1 },
            description: 'Number of columns in the masonry grid (desktop)',
            defaultValue: 3,
        },
        gap: {
            control: { type: 'range', min: 8, max: 48, step: 4 },
            description: 'Gap between items in pixels',
            defaultValue: 24,
        },
        variant: {
            control: 'select',
            options: ['filled', 'outlined'],
            description: 'Visual style for the card images: filled or outlined (matches Card component)',
            defaultValue: 'filled',
        },
        theme: {
            control: 'radio',
            options: ['dark', 'light'],
            description: 'Background theme of the cards',
            defaultValue: 'dark',
        },
        items: {
            control: 'object',
            description: 'Array of items { title, subtitle, description, image } to render in the grid'
        }
    },
};

export const Primary = {
    name: 'Primary',
    args: {
        columns: 3,
        gap: 24,
        variant: 'filled',
        theme: 'dark'
    },
};

export const Secondary = {
    name: 'Secondary',
    args: {
        columns: 3,
        gap: 24,
        variant: 'filled',
        theme: 'light'
    },
    parameters: {
        backgrounds: { default: 'light' }
    }
};

export const PrimaryOutlined = {
    name: 'Primary Outlined',
    args: {
        columns: 3,
        gap: 24,
        variant: 'outlined',
        theme: 'dark'
    },
};

export const SecondaryOutlined = {
    name: 'Secondary Outlined',
    args: {
        columns: 3,
        gap: 24,
        variant: 'outlined',
        theme: 'light'
    },
    parameters: {
        backgrounds: { default: 'light' }
    }
};

export const TwoColumns = {
    args: {
        columns: 2,
        gap: 32,
        variant: 'filled',
        theme: 'dark'
    },
};

export const FourColumnsLargeGap = {
    args: {
        columns: 4,
        gap: 16,
        variant: 'filled',
        theme: 'dark'
    },
};

import React from 'react';
import { ImageList } from './ImageList';

export default {
    title: 'Layout/ImageList',
    component: ImageList,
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
            description: 'Number of columns in the grid (desktop)',
            defaultValue: 3,
        },
        gap: {
            control: { type: 'range', min: 8, max: 48, step: 4 },
            description: 'Gap between images in pixels',
            defaultValue: 24,
        },
        variant: {
            control: 'radio',
            options: ['standard', 'woven'],
            description: 'Visual layout style of the image list',
            defaultValue: 'standard',
        },
        imageVariant: {
            control: 'select',
            options: ['filled', 'outlined'],
            description: 'Visual style for the card images (matches Card component)',
            defaultValue: 'filled',
        },
        theme: {
            control: 'radio',
            options: ['dark', 'light'],
            description: 'Background shadow and border theme of the image wrappers',
            defaultValue: 'dark',
        },
        items: {
            control: 'object',
            description: 'Array of items { title, image } to render in the grid'
        }
    },
};

export const Primary = {
    name: 'Primary / Standard',
    args: {
        columns: 3,
        gap: 24,
        variant: 'standard',
        imageVariant: 'filled',
        theme: 'dark'
    },
};

export const Secondary = {
    name: 'Secondary / Standard',
    args: {
        columns: 3,
        gap: 24,
        variant: 'standard',
        imageVariant: 'filled',
        theme: 'light'
    },
    parameters: {
        backgrounds: { default: 'light' }
    }
};

export const PrimaryWoven = {
    name: 'Primary / Woven',
    args: {
        columns: 3,
        gap: 24,
        variant: 'woven',
        imageVariant: 'filled',
        theme: 'dark'
    },
};

export const SecondaryWoven = {
    name: 'Secondary / Woven',
    args: {
        columns: 3,
        gap: 24,
        variant: 'woven',
        imageVariant: 'filled',
        theme: 'light'
    },
    parameters: {
        backgrounds: { default: 'light' }
    }
};

export const Outlined = {
    name: 'Outlined Variant',
    args: {
        columns: 3,
        gap: 24,
        variant: 'standard',
        imageVariant: 'outlined',
        theme: 'dark'
    },
};

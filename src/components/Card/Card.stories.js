import { Card } from './Card';

export default {
    title: 'Surface/Card',
    component: Card,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        backgrounds: {
            default: 'dark',
            values: [
                { name: 'dark', value: '#1a3344' },
                { name: 'light', value: '#f0f4f7' },
            ],
        },
    },
    argTypes: {
        variant: {
            control: 'select',
            options: ['filled', 'outlined'],
        },
        size: {
            control: 'radio',
            options: ['small', 'medium', 'large'],
            description: 'The width size of the card',
        },
        title: { control: 'text' },
        subtitle: { control: 'text' },
        body: { control: 'text' },
    },
    args: {
        title: 'Text Here',
        subtitle: 'Text',
        body: 'Hereeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaeee',
        variant: 'filled',
        size: 'medium',
    },
};

export const Small = {
    args: {
        size: 'small',
    },
};

export const Medium = {
    args: {
        size: 'medium',
    },
};

export const Large = {
    args: {
        size: 'large',
    },
};

export const Filled = {
    args: {
        variant: 'filled',
    },
};

export const Outlined = {
    args: {
        variant: 'outlined',
    },
};
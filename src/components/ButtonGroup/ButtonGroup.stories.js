import { ButtonGroup } from './ButtonGroup';
import { fn } from 'storybook/test';

export default {
    title: 'Inputs/ButtonGroup',
    component: ButtonGroup,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: { type: 'select' },
            options: ['primary', 'secondary'],
            description: 'Visual style — filled (primary) or outlined (secondary)',
        },
        direction: {
            control: { type: 'select' },
            options: ['horizontal', 'vertical'],
            description: 'Layout axis of the button group',
        },
    },
    args: {
        name: 'button-group',
        onChange: fn(),
        options: [
            { label: 'LABEL', value: '1' },
            { label: 'LABEL', value: '2' },
            { label: 'LABEL', value: '3' },
        ],
        variant: 'primary',
        direction: 'horizontal',
    },
};

/* ── Stories ── */

export const PrimaryHorizontal = {
    name: 'Primary · Horizontal',
    args: {
        variant: 'primary',
        direction: 'horizontal',
    },
};

export const SecondaryHorizontal = {
    name: 'Secondary · Horizontal',
    args: {
        variant: 'secondary',
        direction: 'horizontal',
    },
};

export const PrimaryVertical = {
    name: 'Primary · Vertical',
    args: {
        variant: 'primary',
        direction: 'vertical',
    },
};

export const SecondaryVertical = {
    name: 'Secondary · Vertical',
    args: {
        variant: 'secondary',
        direction: 'vertical',
    },
};
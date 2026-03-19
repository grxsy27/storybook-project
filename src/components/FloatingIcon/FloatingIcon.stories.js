import { FloatingIcon } from './FloatingIcon';
import { fn } from 'storybook/test';

var defaultOptions = [
    { icon: 'upload', onClick: fn() },
    { icon: 'print', onClick: fn() },
    { icon: 'save', onClick: fn() },
    { icon: 'layers', onClick: fn() },
];

export default {
    title: 'Navigation/Floating Icon',
    component: FloatingIcon,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
    },
    argTypes: {
        disabled: { control: 'boolean' },
        defaultOpen: { control: 'boolean' },
    },
    args: {
        options: defaultOptions,
        disabled: false,
        defaultOpen: false,
    },
};

export var Closed = {
    args: {
        defaultOpen: false,
    },
};

export var Open = {
    args: {
        defaultOpen: true,
    },
};

export var Disabled = {
    args: {
        disabled: true,
    },
};

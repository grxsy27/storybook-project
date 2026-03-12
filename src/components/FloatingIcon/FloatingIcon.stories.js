import { FloatingIcon } from './FloatingIcon';
import { fn } from 'storybook/test';

// Icons are passed as string keys — the component resolves them internally.
// This keeps the .js stories file free of any JSX (which Vite won't transform in .js files).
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

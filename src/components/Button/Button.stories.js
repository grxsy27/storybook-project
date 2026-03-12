import { Button } from "./Button";
import { fn } from "storybook/test";

export default {
    title: 'Inputs/Button',
    component: Button,
    tags: ['autodocs'],
    argTypes: {
        primary: { control: 'boolean' },
        ghost: { control: 'boolean' },
        pill: { control: 'boolean' },
        size: { control: 'select', options: ['small', 'medium', 'large'] },
        label: { control: 'text' },
        disabled: { control: 'boolean' },
    },
    args: {
        label: 'Click here',
        primary: true,
        ghost: false,
        pill: false,
        size: 'medium',
        disabled: false,
        onClick: fn(),
    }
};

export const Primary = {};

export const Secondary = {
    args: {
        primary: false,
    }
};

export const Pill = {
    args: {
        label: 'Click here',
        pill: true,
        primary: false,
        ghost: false,
    }
};

export const Disabled = {
    args: {
        disabled: true,
    }
};

export const Numeral = {
    args: {
        label: "1",
        primary: true,
        size: "medium",
        disabled: false,
    }
};

// Ghost / Text-only variant
export const Ghost = {
    args: {
        label: 'Select',
        ghost: true,
        primary: false,
        disabled: false,
    }
};

export const GhostDisabled = {
    args: {
        label: 'Disabled',
        ghost: true,
        primary: false,
        disabled: true,
    }
};

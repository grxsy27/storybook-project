import { Switch } from "./Switch";
import { fn } from "storybook/test";

export default {
    title: 'Inputs/Switch',
    component: Switch,
    tags: ['autodocs'],
    argTypes: {
        checked: { control: 'boolean' },
        disabled: { control: 'boolean' },
        label: { control: 'text' },
        size: {
            control: { type: 'select' },
            options: ['small', 'medium', 'large']
        }
    },
    args: {
        checked: false,
        disabled: false,
        size: 'medium',
        label: '',
        onChange: fn(),
    }
};

export const Primary = {};

export const Disabled = {
    args: {
        disabled: true,
    }
};

export const Checked = {
    args: {
        checked: true,
    }
};

export const CheckedDisabled = {
    args: {
        checked: true,
        disabled: true,
    }
};

export const Small = {
    args: {
        size: 'small',
        label: 'Label',
    }
};

export const Medium = {
    args: {
        size: 'medium',
        label: 'Label',
    }
};

export const Large = {
    args: {
        size: 'large',
        label: 'Label',
    }
};

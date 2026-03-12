import { Radio } from "./Radio";
import { fn } from "storybook/test";

export default {
    title: 'Inputs/Radio',
    component: Radio,
    tags: ['autodocs'],
    argTypes: {
        checked: { control: 'boolean' },
        disabled: { control: 'boolean' },
        label: { control: 'text' },
    },
    args: {
        checked: false,
        disabled: false,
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
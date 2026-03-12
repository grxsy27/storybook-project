import { Ghost } from "./Ghost";
import { fn } from "storybook/test";

export default {
    title: 'Inputs/Ghost',
    component: Ghost,
    tags: ['autodocs'],
    argTypes: {
        size: { control: 'select', options: ['small', 'medium', 'large'] },
        label: { control: 'text' },
        disabled: { control: 'boolean' },
    },
    args: {
        label: 'Click here',
        size: 'medium',
        disabled: false,
        onClick: fn(),
    }
};

export const Default = {};

export const Disabled = {
    args: {
        disabled: true,
        label: 'Click here',
    }
};

import { RadioGroup } from "./RadioGroup";
import { fn } from "storybook/test";

export default {
    title: 'Inputs/RadioGroup',
    component: RadioGroup,
    tags: ['autodocs'],
    argTypes: {
        direction: {
            control: { type: 'select' },
            options: ['vertical', 'horizontal'],
        },
    },
    args: {
        name: 'radio-group',
        onChange: fn(),
        options: [
            { label: 'Option 1', value: '1' },
            { label: 'Option 2', value: '2' },
            { label: 'Option 3', value: '3' },
            { label: 'Option 4', value: '4' },
        ]
    }
};

export const Vertical = {
    args: {
        direction: 'vertical',
    }
};

export const Horizontal = {
    args: {
        direction: 'horizontal',
        options: [
            { label: 'Label', value: '1' },
            { label: 'Label', value: '2' },
            { label: 'Label', value: '3' },
        ]
    }
};
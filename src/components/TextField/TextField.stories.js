import { TextField } from './TextField';

export default {
    title: 'Inputs/TextField',
    component: TextField,
    tags: ['autodocs'],
    argTypes: {
        size: {
            control: 'select',
            options: ['small', 'medium', 'large'],
            description: 'Width of the text field',
        },
        label: {
            control: 'text',
            description: 'Label displayed above the input',
        },
        placeholder: {
            control: 'text',
            description: 'Placeholder text inside the input',
        },
        disabled: {
            control: 'boolean',
            description: 'Disables the text field',
        },
    },
}

// Small text field
export const Small = {
    args: {
        size: 'small',
        label: 'LABEL',
        placeholder: 'Text field data',
        disabled: false,
    }
}

// Medium text field
export const Medium = {
    args: {
        size: 'medium',
        label: 'LABEL',
        placeholder: 'Text field data',
        disabled: false,
    }
}

// Large text field
export const Large = {
    args: {
        size: 'large',
        label: 'LABEL',
        placeholder: 'Text field data',
        disabled: false,
    }
}

// Disabled state
export const Disabled = {
    args: {
        size: 'medium',
        label: 'LABEL',
        placeholder: 'Text field data',
        disabled: true,
    }
}
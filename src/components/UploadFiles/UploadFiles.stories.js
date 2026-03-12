import { UploadFiles } from "./UploadFiles";
import { fn } from "storybook/test";

export default {
    title: 'Inputs/UploadFiles',
    component: UploadFiles,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: { type: 'select' },
            options: ['primary', 'outline'],
            description: 'Visual style of the button',
        },
        label: {
            control: 'text',
            description: 'Button label text',
        },
        disabled: {
            control: 'boolean',
            description: 'Disables the upload button',
        },
    },
    args: {
        onFileSelect: fn(),
    }
};

export const Primary = {
    args: {
        label: 'UPLOAD FILES',
        variant: 'primary',
        disabled: false,
    }
};

export const Outline = {
    args: {
        label: 'UPLOAD FILES',
        variant: 'outline',
        disabled: false,
    }
};

export const Disabled = {
    args: {
        label: 'UPLOAD FILES',
        variant: 'primary',
        disabled: true,
    }
};
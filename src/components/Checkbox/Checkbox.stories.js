import { Checkbox } from "./Checkbox";
import { fn } from "storybook/test";

export default {
    title: 'Inputs/Checkbox',
    component: Checkbox,
    tags: ['autodocs'],
    argTypes: {
        checked: { control: 'boolean' },
        indeterminate: { control: 'boolean' },
        disabled: { control: 'boolean' },
        label: { control: 'text' },
    },
    args: {
        checked: false,
        indeterminate: false,
        disabled: false,
        label: '',
    }
};

export const Checked = {
    args: {
        checked: true,
    }
};

export const Unchecked = {
    args: {
        checked: false,
    }
};

export const Disabled = {
    args: {
        disabled: true,
        checked: true,
    }
};

export const WithLabel = {
    args: {
        label: 'Label',
        checked: false,
    }
};

export const WithLabelChecked = {
    args: {
        label: 'Label',
        checked: true,
    }
};

export const WithLabelDisabled = {
    args: {
        label: 'Label',
        checked: false,
        disabled: true,
    }
};

export const Indeterminate = {
    args: {
        indeterminate: true,
        checked: false,
    }
};

export const IndeterminateWithLabel = {
    args: {
        indeterminate: true,
        checked: false,
        label: 'Label',
    }
};

export const IndeterminateDisabled = {
    args: {
        indeterminate: true,
        checked: false,
        disabled: true,
        label: 'Label',
    }
};

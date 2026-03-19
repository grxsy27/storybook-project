import { Icon } from "./Icon";

export default {
    title: 'Inputs/Icon Button',
    component: Icon,
    tags: ['autodocs'],
    argTypes: {
        disabled: {
            control: 'boolean',
            description: 'Disables the icon — applies grey color, reduced opacity, and blocks interaction',
        },
    },
}

export const Primary = {
    args: {
        disabled: false,
    }
}

export const Disabled = {
    args: {
        disabled: true,
    }
}

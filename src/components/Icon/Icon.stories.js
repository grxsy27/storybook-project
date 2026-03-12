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

// Default (enabled) state — hover over it in Storybook to see the cyan highlight
export const Primary = {
    args: {
        disabled: false,
    }
}

// Disabled state — grey, faded, cursor: not-allowed
export const Disabled = {
    args: {
        disabled: true,
    }
}

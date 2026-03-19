import { Badge } from "./Badge";

export default {
    title: 'Inputs/Badge',
    component: Badge,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['default', 'no-badge'],
            description: 'Visual style of the badge icon',
        },
        count: {
            control: 'number',
            description: 'Notification count shown on the badge bubble. Leave undefined to hide the bubble.',
        },
        disabled: {
            control: 'boolean',
            description: 'Disables the badge — applies grey color',
        },
    },
}

export const Default = {
    args: {
        variant: 'default',
        count: 4,
        disabled: false,
    }
}

export const Pressed = {
    args: {
        variant: 'no-badge',
        count: undefined,
        disabled: false,
    }
}

export const Disabled = {
    args: {
        variant: 'default',
        count: undefined,
        disabled: true,
    }
}

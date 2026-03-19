import { ButIcon } from "./ButIcon";

export default {
    title: 'Inputs/Buttons With Icon',
    component: ButIcon,
    tags: ['autodocs'],
    argTypes: {
        label: {
            control: 'text',
            description: 'Text label shown on the button',
            defaultValue: 'DELETE',
        },
        variant: {
            control: { type: 'select', options: ['outline', 'primary'] },
            description: 'Visual style — outline (bordered) or primary (filled)',
            defaultValue: 'primary',
        },
        disabled: {
            control: 'boolean',
            description: 'Disables the button — grey out, no hover/click',
            defaultValue: false,
        },
    },
}

export const Outline = {
    args: {
        label: 'DELETE',
        variant: 'outline',
        disabled: false,
    }
}

export const Primary = {
    args: {
        label: 'DELETE',
        variant: 'primary',
        disabled: false,
    }
}

export const Disabled = {
    args: {
        label: 'DELETE',
        variant: 'primary',
        disabled: true,
    }
}

export const OutlineDisabled = {
    args: {
        label: 'DELETE',
        variant: 'outline',
        disabled: true,
    }
}

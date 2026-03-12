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

// ── Stories ────────────────────────────────────────────────

// White background, dark border — for use on light backgrounds
export const Outline = {
    args: {
        label: 'DELETE',
        variant: 'outline',
        disabled: false,
    }
}

// Dark navy fill — default filled style
export const Primary = {
    args: {
        label: 'DELETE',
        variant: 'primary',
        disabled: false,
    }
}

// Greyed out, not interactive
export const Disabled = {
    args: {
        label: 'DELETE',
        variant: 'primary',
        disabled: true,
    }
}

// Outline variant in disabled state
export const OutlineDisabled = {
    args: {
        label: 'DELETE',
        variant: 'outline',
        disabled: true,
    }
}

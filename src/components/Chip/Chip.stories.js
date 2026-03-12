import { Chip } from "./Chip";

export default {
    title: "Data Display/Chip Button",
    component: Chip,
    tags: ['autodocs'],
    argTypes: {
        label: {
            control: "text",
            description: "Text shown inside the chip",
        },
        variant: {
            control: { type: "select" },
            options: ["primary", "secondary", "outline"],
            description: "Visual style of the chip",
        },
        disabled: {
            control: "boolean",
            description: "Disables the chip — grey out, no hover or click",
        },
    },
};

// ── Stories ────────────────────────────────────────────────

// Dark navy chip — hover to see cyan, click to see pressed
export const Primary = {
    args: {
        label: "Click here",
        variant: "primary",
        disabled: false,
    },
};

// Grey chip — hover darkens it, click presses it
export const Secondary = {
    args: {
        label: "Click here",
        variant: "secondary",
        disabled: false,
    },
};

// Transparent chip with border — hover fills it with navy
export const Outline = {
    args: {
        label: "Click here",
        variant: "outline",
        disabled: false,
    },
};

// Greyed out chip — no hover or click interaction
export const Disabled = {
    args: {
        label: "Click here",
        variant: "primary",
        disabled: true,
    },
};
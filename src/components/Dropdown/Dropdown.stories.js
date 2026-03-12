import React from "react";
import { Dropdown } from "./Dropdown";

export default {
    title: "Inputs/Dropdown",
    component: Dropdown,
    tags: ["autodocs"],
    argTypes: {
        label: {
            control: "text",
            description: "Label text shown inside the trigger button",
        },
        options: {
            control: "object",
            description: "Array of option objects: { label: string }",
        },
        variant: {
            control: { type: "select" },
            options: ["primary", "secondary"],
            description: "Visual style variant",
        },
        disabled: {
            control: "boolean",
            description: "Disables the dropdown",
        },
        defaultOpen: {
            control: "boolean",
            description: "Whether the dropdown starts open",
        },
        rounded: {
            control: 'boolean',
        }
    },
};

const sampleOptions = [
    { label: "Option data" },
    { label: "Option data" },
    { label: "Option data" },
];

/* ── PRIMARY STORIES ─────────────────────────────────── */

export const PrimaryDefault = {
    name: "Primary / Default",
    args: {
        label: "LABEL",
        options: sampleOptions,
        variant: "primary",
        disabled: false,
        defaultOpen: false,
    },
};

export const PrimaryOpen = {
    name: "Primary / Open",
    args: {
        label: "LABEL",
        options: sampleOptions,
        variant: "primary",
        disabled: false,
        defaultOpen: true,
    },
};

export const PrimaryDisabled = {
    name: "Primary / Disabled",
    args: {
        label: "LABEL",
        options: sampleOptions,
        variant: "primary",
        disabled: true,
        defaultOpen: false,
    },
};

export const PrimaryRounded ={
    name: 'Primary / Rounded',
    args:{
        variant: 'primary',
        rounded: true,
    }
}
/* ── SECONDARY STORIES ───────────────────────────────── */

export const SecondaryDefault = {
    name: "Secondary / Default",
    args: {
        label: "LABEL",
        options: sampleOptions,
        variant: "secondary",
        disabled: false,
        defaultOpen: false,
    },
};

export const SecondaryOpen = {
    name: "Secondary / Open",
    args: {
        label: "LABEL",
        options: sampleOptions,
        variant: "secondary",
        disabled: false,
        defaultOpen: true,
    },
};

export const SecondaryDisabled = {
    name: "Secondary / Disabled",
    args: {
        label: "LABEL",
        options: sampleOptions,
        variant: "secondary",
        disabled: true,
        defaultOpen: false,
    },
};

/* ── PREVIEW — both rows inside purple dashed boxes ─── */

const boxStyle = {
    border: "2px dashed #a855f7",
    borderRadius: "12px",
    padding: "24px 32px",
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-start",
    gap: "32px",
    background: "#ffffff",
    maxWidth: "700px",
    marginBottom: "24px",
};


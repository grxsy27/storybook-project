import { Menu } from "./Menu";

export default {
    title: "Navigation/Menu",
    component: Menu,
    parameters: {
        layout: "centered",
    },
    argTypes: {
        options: {
            control: "object",
            description: "Array of option objects: { label: string }",
        },
    },
};

export const Default = {
    args: {
        options: [
            { label: "Option data" },
            { label: "Option data" },
            { label: "Option data" },
            { label: "Option data" },
            { label: "Option data" },
            { label: "Option data" },
            { label: "Option data" },
            { label: "Option data" },
        ],
    },
    name: "Default",
};

export const CustomOptions = {
    args: {
        options: [
            { label: "Dashboard" },
            { label: "Profile" },
            { label: "Settings" },
            { label: "Logout" },
        ],
    },
    name: "Custom Options",
};

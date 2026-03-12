import { SideNavigation } from './SideNavigation';

export default {
    title: 'Navigation/SideNavigation',
    component: SideNavigation,
    parameters: {
        layout: 'fullscreen',
    },
    argTypes: {
        defaultOpen: {
            control: 'boolean',
            description: 'Whether the sidebar starts open or closed',
        },
        darkMode: {
            control: 'boolean',
            description: 'Whether the sidebar is in dark mode',
        },
    },
};

export const Open = {
    args: {
        defaultOpen: true,
    },
    name: 'Open',
};

export const Closed = {
    args: {
        defaultOpen: false,
    },
    name: 'Closed',
};

export const DarkOpen = {
    args: {
        defaultOpen: true,
        darkMode: true,
    },
    name: 'Dark Open',
};

export const DarkClosed = {
    args: {
        defaultOpen: false,
        darkMode: true,
    },
    name: 'Dark Closed',
};

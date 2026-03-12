import { Timeline } from './Timeline';

export default {
    title: 'Lab/Timeline',
    component: Timeline,
    parameters: {
        layout: 'centered',
    },
    argTypes: {
        variant: {
            control: { type: 'select' },
            options: ['inactive', 'active'],
            description: 'Visual variant: inactive (outline circle, cyan label) or active (filled circle, dark label)',
        },
        items: {
            control: 'object',
            description: 'Array of timeline entries: { label: string }',
        },
    },
};

export const Inactive = {
    args: {
        variant: 'inactive',
        items: [
            { label: 'TEXT HERE' },
            { label: 'TEXT HERE' },
            { label: 'TEXT HERE' },
            { label: 'TEXT HERE' },
        ],
    },
    name: 'Inactive',
};

export const Active = {
    args: {
        variant: 'active',
        items: [
            { label: 'TEXT HERE' },
            { label: 'TEXT HERE' },
            { label: 'TEXT HERE' },
            { label: 'TEXT HERE' },
        ],
    },
    name: 'Active',
};

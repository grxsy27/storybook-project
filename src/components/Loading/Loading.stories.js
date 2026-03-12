import { Loading } from './Loading';

export default {
    title: 'Feedback/Loading',
    component: Loading,
    parameters: {
        layout: 'centered',
    },
    argTypes: {
        size: {
            control: { type: 'range', min: 24, max: 200 },
            description: 'Diameter in px',
        },
        strokeWidth: {
            control: { type: 'number', min: 1, max: 12 },
            description: 'Thickness of the arc',
        },
        color: {
            control: 'color',
            description: 'Arc colour',
        },
        trackColor: {
            control: 'color',
            description: 'Background track colour',
        },
    },
};

export const Default = {
    args: {
        size: 64,
        strokeWidth: 6,
        color: '#27D0FF',
        trackColor: '#D9D9D9',
    },
    name: 'Default',
};

export const Small = {
    args: {
        size: 32,
        strokeWidth: 5,
        color: '#27D0FF',
        trackColor: '#D9D9D9',
    },
    name: 'Small',
};

export const Large = {
    args: {
        size: 120,
        strokeWidth: 8,
        color: '#27D0FF',
        trackColor: '#D9D9D9',
    },
    name: 'Large',
};
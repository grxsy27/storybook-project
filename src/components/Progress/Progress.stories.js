import { Progress } from './Progress';

export default {
    title: 'Navigation/Progress',
    component: Progress,
    parameters: {
        layout: 'centered',
    },
    argTypes: {
        steps: {
            control: { type: 'number', min: 1, max: 10 },
            description: 'Total number of steps',
        },
        currentStep: {
            control: { type: 'number', min: 1, max: 10 },
            description: 'The currently active step (1-based)',
        },
    },
};

export const Step1Active = {
    args: {
        steps: 3,
        currentStep: 1,
    },
    name: 'Step 1 Active',
};

export const Step2Active = {
    args: {
        steps: 3,
        currentStep: 2,
    },
    name: 'Step 2 Active',
};

export const Step3Active = {
    args: {
        steps: 3,
        currentStep: 3,
    },
    name: 'Step 3 Active',
};
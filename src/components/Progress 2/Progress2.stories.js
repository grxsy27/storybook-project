import { Progress2 } from './Progress2';

export default {
    title: 'Navigation/Progress2',
    component: Progress2,
    parameters: {
        layout: 'centered',
    },
    argTypes: {
        steps: {
            control: { type: 'number', min: 1, max: 10 },
            description: 'Total dots in the timeline',
        },
        currentStep: {
            control: { type: 'number', min: 1, max: 10 },
            description: 'The active stage (1-indexed)',
        },
    },
};

export const Step1Active = {
    args: { steps: 4, currentStep: 1 },
    name: 'Step 1 Active',
};

export const Step2Active = {
    args: { steps: 4, currentStep: 2 },
    name: 'Step 2 Active',
};

export const Step3Active = {
    args: { steps: 4, currentStep: 3 },
    name: 'Step 3 Active',
};

export const Step4Active = {
    args: { steps: 4, currentStep: 4 },
    name: 'Step 4 Active',
};
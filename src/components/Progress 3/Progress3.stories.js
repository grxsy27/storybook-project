import { Progress3 } from './Progress3';

export default {
    title: 'Navigation/Progress3',
    component: Progress3,
    parameters: {
        layout: 'centered',
    },
    argTypes: {
        steps: {
            control: { type: 'number', min: 1, max: 12 },
            description: 'Total number of pills',
        },
        currentStep: {
            control: { type: 'number', min: 1, max: 12 },
            description: 'The currently highlighted pill',
        },
    },
};

export const Step1 = {
    args: { steps: 6, currentStep: 1 },
    name: 'Step 1',
};

export const Step2 = {
    args: { steps: 6, currentStep: 2 },
    name: 'Step 2',
};

export const Step3 = {
    args: { steps: 6, currentStep: 3 },
    name: 'Step 3',
};

export const Step4 = {
    args: { steps: 6, currentStep: 4 },
    name: 'Step 4',
};

export const Step5 = {
    args: { steps: 6, currentStep: 5 },
    name: 'Step 5',
};

export const Step6 = {
    args: { steps: 6, currentStep: 6 },
    name: 'Step 6 (Complete)',
};
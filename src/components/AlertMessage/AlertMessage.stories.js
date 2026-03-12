import { AlertMessage } from './AlertMessage';

export default {
    title: 'Feedback/AlertMessage',
    component: AlertMessage,
    parameters: {
        layout: 'centered',
    },
    argTypes: {
        variant: {
            control: { type: 'select' },
            options: ['success', 'error', 'warning', 'info'],
        },
        message: { control: 'text' },
        backgroundColor: { control: 'color' },
    },
};

export const Success = {
    args: { variant: 'success', message: 'Alert Message' },
    name: 'Success',
};

export const Error = {
    args: { variant: 'error', message: 'Alert Message' },
    name: 'Error',
};

export const Warning = {
    args: { variant: 'warning', message: 'Alert Message' },
    name: 'Warning',
};

export const Info = {
    args: { variant: 'info', message: 'Alert Message' },
    name: 'Info',
};
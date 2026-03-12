import { AlertBox } from './AlertBox';

export default {
    title: 'Feedback/AlertBox',
    component: AlertBox,
    id: 'feedback-alertbox',
    parameters: {
        layout: 'centered',
    },
    argTypes: {
        title: { control: 'text' },
        message: { control: 'text' },
        disagreeText: { control: 'text' },
        agreeText: { control: 'text' },
        onDisagree: { action: 'disagreed' },
        onAgree: { action: 'agreed' },
    },
};

// Default view showing only one button
export const SingleButton = {
    args: {
        title: 'Update Successful',
        message: 'The system has been updated to the latest version.',
        agreeText: 'CLOSE',
    },
    name: 'Single Button',
};

// Two button view (triggered by adding disagreeText)
export const TwoButtons = {
    args: {
        title: 'Delete Item?',
        message: 'Are you sure? This cannot be undone.',
        disagreeText: 'CANCEL',
        agreeText: 'DELETE',
    },
    name: 'Two Buttons',
};
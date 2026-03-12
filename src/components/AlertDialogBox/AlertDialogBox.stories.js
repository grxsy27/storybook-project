import { AlertDialogBox } from './AlertDialogBox';

export default {
    title: 'Feedback/AlertDialogBox',
    component: AlertDialogBox,
    id: 'feedback-alertdialogbox',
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

export const Default = {
    args: {},
    name: 'Default',
};

export const CustomContent = {
    args: {
        title: 'Discard draft?',
        message: 'Are you sure you want to discard this draft? You will lose all your changes.',
        disagreeText: 'KEEP EDITING',
        agreeText: 'DISCARD',
    },
    name: 'Custom Content',
};

export const DeleteConfirm = {
    args: {
        title: 'Delete this item?',
        message: 'This action cannot be undone. The item will be permanently removed.',
        disagreeText: 'CANCEL',
        agreeText: 'DELETE',
    },
    name: 'Delete Confirm',
};
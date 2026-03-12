import { Skeleton } from './Skeleton';

export default {
    title: 'Feedback/Skeleton',
    component: Skeleton,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
    },
    argTypes: {
        variant: {
            control: 'select',
            options: ['default', 'addServices', 'serviceModal', 'passengerInformation', 'insideForm'],
        },
    },
};

export var Default = {
    args: { variant: 'default' },
};

export var AddServices = {
    args: { variant: 'addServices' },
};

export var ServiceModal = {
    args: { variant: 'serviceModal' },
};

export var SupplierModal = {
    args: { variant: 'supplierModal'},
};
export var PassengerInformation = {
    args: { variant: 'passengerInformation'},
}
export var insideForm = {
    args: { variant: 'insideForm'},
}

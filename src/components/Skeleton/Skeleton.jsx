import React from 'react';
import './Skeleton.css';
import { TravelFusionInitialPage } from './TravelFusionInitialPage';
import { TravelFusionAddServices } from './TravelFusionAddServices';
import { ServiceModal } from './ServiceModal';
import { SupplierModal } from './SupplierModal';
import { PassengerInformation } from './PassengerInformation';
import { InsideForm } from './InsideForm';

export const Skeleton = ({ variant = 'default', ...props }) => {
    if (variant === 'addServices') return <TravelFusionAddServices {...props} />;
    if (variant === 'serviceModal') return <ServiceModal {...props} />;
    if (variant === 'supplierModal') return <SupplierModal {...props} />;
    if (variant === 'passengerInformation') return <PassengerInformation {...props} />;
    if (variant === 'insideForm') return <InsideForm {...props} />
    return <TravelFusionInitialPage {...props} />;
};

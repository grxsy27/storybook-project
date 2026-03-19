import React from 'react';
import './PassengerInformation.css';

const Bone = ({ className = '', style = {} }) => (

    <span className={`passinfo-bone ${className}`} style={style} />
);

export const PassengerInformation = () => {
    return (

        <div className="passinfo-modal">

            {}
            <Bone className="passinfo-heading-pill" /> {}

            {}
            <Bone className="passinfo-row-bar" /> {}
            <Bone className="passinfo-row-bar" /> {}

        </div>
    );
};
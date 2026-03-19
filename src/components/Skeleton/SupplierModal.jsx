import React from 'react';
import './SupplierModal.css';

const Bone = ({ className = '', style = {} }) => (
    <span className={`supplier-bone ${className}`} style={style} />
);

export const SupplierModal = () => {
    return (
        <div className="supplier-modal">

            {}
            <div className="supplier-topbar">
                <Bone className="supplier-heading-pill" />
                <Bone className="supplier-close-dot" />
            </div>

            {}
            <div className="supplier-rows">
                <Bone className="supplier-row-bar" />
                <Bone className="supplier-row-bar" />
                <Bone className="supplier-row-bar" />
                <Bone className="supplier-row-bar" />
                <Bone className="supplier-row-bar" />
            </div>

            {}
            <Bone className="supplier-content-block" />

            {}
            <div className="supplier-footer">
                <Bone className="supplier-action-btn" />
            </div>

        </div>
    );
};
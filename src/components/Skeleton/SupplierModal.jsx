import React from 'react';
import './SupplierModal.css';

const Bone = ({ className = '', style = {} }) => (
    <span className={`supplier-bone ${className}`} style={style} />
);

export const SupplierModal = () => {
    return (
        <div className="supplier-modal">

            {/* Top bar: heading pill + close dot */}
            <div className="supplier-topbar">
                <Bone className="supplier-heading-pill" />
                <Bone className="supplier-close-dot" />
            </div>

            {/* 5 thin full-width row bars */}
            <div className="supplier-rows">
                <Bone className="supplier-row-bar" />
                <Bone className="supplier-row-bar" />
                <Bone className="supplier-row-bar" />
                <Bone className="supplier-row-bar" />
                <Bone className="supplier-row-bar" />
            </div>

            {/* Taller content block */}
            <Bone className="supplier-content-block" />

            {/* Empty space + bottom-right action button */}
            <div className="supplier-footer">
                <Bone className="supplier-action-btn" />
            </div>

        </div>
    );
};
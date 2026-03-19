import React from 'react';
import './ServiceModal.css';

const Bone = ({ className = '', style = {} }) => (
    <span className={`sm-bone ${className}`} style={style} />
);

export const ServiceModal = () => {
    return (
        <div className="sm-modal">

            {}
            <div className="sm-topbar">
                <Bone className="sm-tag-pill" />
                <Bone className="sm-close-dot" />
            </div>

            {}
            <div className="sm-heading-row">
                <Bone className="sm-heading-pill" />
            </div>

            {}
            <div className="sm-cards-row">
                <Bone className="sm-card" />
                <Bone className="sm-card" />
                <Bone className="sm-card" />
            </div>

            {}
            <div className="sm-body" />

            {}
            <div className="sm-footer">
                <Bone className="sm-scroll-pill" />
                <div className="sm-footer-actions">
                    <Bone className="sm-action-btn" />
                    <Bone className="sm-action-btn" />
                </div>
            </div>

        </div>
    );
};

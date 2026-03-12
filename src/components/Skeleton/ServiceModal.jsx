import React from 'react';
import './ServiceModal.css';

const Bone = ({ className = '', style = {} }) => (
    <span className={`sm-bone ${className}`} style={style} />
);

export const ServiceModal = () => {
    return (
        <div className="sm-modal">

            {/* ── Top row: small tag + close dot ───────────── */}
            <div className="sm-topbar">
                <Bone className="sm-tag-pill" />
                <Bone className="sm-close-dot" />
            </div>

            {/* ── Heading pill ──────────────────────────────── */}
            <div className="sm-heading-row">
                <Bone className="sm-heading-pill" />
            </div>

            {/* ── Three card blocks ─────────────────────────── */}
            <div className="sm-cards-row">
                <Bone className="sm-card" />
                <Bone className="sm-card" />
                <Bone className="sm-card" />
            </div>

            {/* ── Empty body area ───────────────────────────── */}
            <div className="sm-body" />

            {/* ── Bottom: scroll indicator + action buttons ─── */}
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

import React from 'react';
import './TravelFusionAddServices.css';

/* Reusable skeleton atoms */
const Bone = ({ className = '', style = {} }) => (
    <span className={`sk-bone ${className}`} style={style} />
);

const Row = ({ children, className = '', style = {} }) => (
    <div className={`sk-row ${className}`} style={style}>{children}</div>
);

export const TravelFusionAddServices = () => {
    return (
        <div className="sk-page">

            {/* ── Left Sidebar ─────────────────────────────── */}
            <aside className="sk-sidebar">
                {Array.from({ length: 13 }).map((_, i) => (
                    <div className="sk-sidebar-item" key={i}>
                        <Bone className="sk-dot" />
                        <Bone className="sk-sidebar-line" style={{ width: `${48 + (i % 3) * 16}px` }} />
                    </div>
                ))}
            </aside>

            {/* ── Main Content ─────────────────────────────── */}
            <main className="sk-main">

                {/* Top bar */}
                <div className="sk-topbar">
                    <div className="sk-topbar-right">
                        <Bone className="sk-pill sk-pill--sm" />
                        <Bone className="sk-pill sk-pill--sm" />
                        <Bone className="sk-dot sk-dot--sm" />
                    </div>
                </div>

                {/* ── Section 1: Filters ────────────────────── */}
                <div className="sk-section">
                    {/* Heading */}
                    <Row><Bone className="sk-pill sk-pill--heading" /></Row>

                    {/* Filter row 1 — 4 chips */}
                    <Row className="sk-chip-row">
                        <Bone className="sk-chip" />
                        <Bone className="sk-chip" />
                        <Bone className="sk-chip" />
                        <Bone className="sk-chip" />
                    </Row>

                    {/* Small label under row 1 */}
                    <Row><Bone className="sk-pill sk-pill--xs" /></Row>

                    {/* Filter row 2 — 4 chips */}
                    <Row className="sk-chip-row">
                        <Bone className="sk-chip" />
                        <Bone className="sk-chip" />
                        <Bone className="sk-chip" />
                        <Bone className="sk-chip" />
                    </Row>

                    {/* Small label under row 2 */}
                    <Row><Bone className="sk-pill sk-pill--xs" /></Row>

                    {/* Filter row 3 — 2 chips */}
                    <Row className="sk-chip-row">
                        <Bone className="sk-chip" />
                        <Bone className="sk-chip" />
                    </Row>
                </div>

                <div className="sk-divider" />

                {/* ── Section 2: Two cards side by side ────── */}
                <div className="sk-section">
                    <Row><Bone className="sk-pill sk-pill--heading" /></Row>
                    <Row className="sk-card-row">
                        <Bone className="sk-card-block" />
                        <Bone className="sk-card-block" />
                    </Row>
                </div>

                <div className="sk-divider" />

                {/* ── Section 3: Wide tall block ────────────── */}
                <div className="sk-section">
                    <Row><Bone className="sk-pill sk-pill--heading" /></Row>
                    <Bone className="sk-wide-block" />
                </div>

                {/* ── Pagination row ─────────────────────────── */}
                <div className="sk-pagination">
                    <Bone className="sk-pag-dash" />
                    <Bone className="sk-dot sk-dot--sm" />
                    <Bone className="sk-pag-dash" />
                    <Bone className="sk-dot sk-dot--sm" />
                    <Bone className="sk-pag-dash sk-pag-dash--long" />
                    <Bone className="sk-dot sk-dot--sm" />
                    <Bone className="sk-pag-dash" />
                </div>

                {/* ── Tab chips row ──────────────────────────── */}
                <div className="sk-tabs">
                    <Bone className="sk-tab-chip" />
                    <Bone className="sk-tab-chip" />
                    <Bone className="sk-tab-chip" />
                </div>

                {/* ── Bottom-right scrollbar line ────────────── */}
                <div className="sk-footer">
                    <Bone className="sk-scrollbar-pill" />
                </div>
            </main>

            {/* ── Right scrollbar track ─────────────────────── */}
            <div className="sk-scrolltrack">
                <Bone className="sk-scrollthumb" />
            </div>
        </div>
    );
};

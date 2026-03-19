import React from 'react';
import './TravelFusionInitailPage.css';

const Bone = ({ className = '', style = {} }) => (
    <span className={`sk-bone ${className}`} style={style} />
);

const Row = ({ children, className = '', style = {} }) => (
    <div className={`sk-row ${className}`} style={style}>{children}</div>
);

export const TravelFusionInitialPage = () => {
    return (
        <div className="sk-page">

            {}
            <aside className="sk-sidebar">
                {Array.from({ length: 13 }).map((_, i) => (
                    <div className="sk-sidebar-item" key={i}>
                        <Bone className="sk-dot" />
                        <Bone className="sk-sidebar-line" style={{ width: `${48 + (i % 3) * 16}px` }} />
                    </div>
                ))}
            </aside>

            {}
            <main className="sk-main">

                {}
                <div className="sk-topbar">
                    <div className="sk-topbar-right">
                        <Bone className="sk-pill sk-pill--sm" />
                        <Bone className="sk-pill sk-pill--sm" />
                        <Bone className="sk-dot sk-dot--sm" />
                    </div>
                </div>

                {}
                <div className="sk-section">
                    {}
                    <Row><Bone className="sk-pill sk-pill--heading" /></Row>

                    {}
                    <Row className="sk-chip-row">
                        <Bone className="sk-chip" />
                        <Bone className="sk-chip" />
                        <Bone className="sk-chip" />
                        <Bone className="sk-chip" />
                    </Row>

                    {}
                    <Row><Bone className="sk-pill sk-pill--xs" /></Row>

                    {}
                    <Row className="sk-chip-row">
                        <Bone className="sk-chip" />
                        <Bone className="sk-chip" />
                        <Bone className="sk-chip" />
                        <Bone className="sk-chip" />
                    </Row>

                    {}
                    <Row><Bone className="sk-pill sk-pill--xs" /></Row>

                    {}
                    <Row className="sk-chip-row">
                        <Bone className="sk-chip" />
                        <Bone className="sk-chip" />
                    </Row>
                </div>

                <div className="sk-divider" />

                {}
                <div className="sk-section">
                    <Row><Bone className="sk-pill sk-pill--heading" /></Row>
                    <Row className="sk-card-row">
                        <Bone className="sk-card-block" />
                        <Bone className="sk-card-block" />
                    </Row>
                </div>

                <div className="sk-divider" />

                {}
                <div className="sk-section">
                    <Row><Bone className="sk-pill sk-pill--heading" /></Row>
                    <Bone className="sk-wide-block" />
                </div>

                {}
                <div className="sk-pagination">
                    <Bone className="sk-pag-dash" />
                    <Bone className="sk-dot sk-dot--sm" />
                    <Bone className="sk-pag-dash" />
                    <Bone className="sk-dot sk-dot--sm" />
                    <Bone className="sk-pag-dash sk-pag-dash--long" />
                    <Bone className="sk-dot sk-dot--sm" />
                    <Bone className="sk-pag-dash" />
                </div>

                {}
                <div className="sk-tabs">
                    <Bone className="sk-tab-chip" />
                    <Bone className="sk-tab-chip" />
                    <Bone className="sk-tab-chip" />
                </div>

                {}
                <div className="sk-footer">
                    <Bone className="sk-scrollbar-pill" />
                </div>
            </main>

            {}
            <div className="sk-scrolltrack">
                <Bone className="sk-scrollthumb" />
            </div>
        </div>
    );
};

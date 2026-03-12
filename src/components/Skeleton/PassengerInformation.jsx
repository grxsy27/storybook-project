import React from 'react'; /* Import React so we can write JSX */
import './PassengerInformation.css'; /* Import the CSS styles for this component */

/* Bone: a reusable skeleton "block" that shows the shimmer animation.
   - className: lets each Bone have its own size/shape via a CSS class
   - style: allows optional inline style overrides */
const Bone = ({ className = '', style = {} }) => (
    /* renders a <span> with the base shimmer class + any extra class passed in */
    <span className={`passinfo-bone ${className}`} style={style} />
);

/* PassengerInformation: the main skeleton screen component */
export const PassengerInformation = () => {
    return (
        /* Outer card container — white box with blue border */
        <div className="passinfo-modal">

            {/* ── Heading pill (top-left short label) ──────── */}
            <Bone className="passinfo-heading-pill" /> {/* short pill acting as a title placeholder */}

            {/* ── Two full-width thin row bars ─────────────── */}
            <Bone className="passinfo-row-bar" /> {/* first row — e.g. passenger name field */}
            <Bone className="passinfo-row-bar" /> {/* second row — e.g. passenger details field */}

        </div>
    );
};
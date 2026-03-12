import React from 'react';
import './InsideForm.css';

const Bone = ({className = '', style = {}}) => (
    <span className={`inside-bone ${className}`} style={style}/>
);

export const InsideForm = () => {
    return (
        <div className="inside-form-modal">
            {/* <Bone className="inside-form-heading-pill"/>
            <Bone className="inside-form-row-bar"/>
            <Bone className="inside-form-row-bar"/> */}
            <div className='inside-form-topbar'>
                <Bone className= "inside-form-heading-pill"/>
                <Bone className= "inside-form-close-dot"/>
            </div>
            <div className="inside-form-cards-row">
                <Bone className="inside-form-card"/>
                <Bone className="inside-form-card"/>
                <Bone className="inside-form-card"/>
                <Bone className="inside-form-card"/>
            </div>
            <div className="inside-form-cards-row">
                <Bone className="inside-form-card"/>
                <Bone className="inside-form-card"/>
                <Bone className="inside-form-card"/>
                <Bone className="inside-form-card"/>
            </div>
            <div className="inside-form-cards-row">
                <Bone className="inside-form-card"/>
                <Bone className="inside-form-card"/>
            </div>
        </div>
    );
};
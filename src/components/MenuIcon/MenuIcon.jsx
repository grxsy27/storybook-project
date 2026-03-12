import React from 'react';
import './MenuIcon.css';

export const MenuIcon = ({ type = 'burger', color = 'black' }) => {
  // Map types to specific class names
  const iconClass = `menu-icon icon-${type}`;
  
  return (
    <div className={iconClass} style={{ '--icon-color': color }}>
      <span className="line dot-1"></span>
      <span className="line dot-2"></span>
      <span className="line dot-3"></span>
    </div>
  );
};
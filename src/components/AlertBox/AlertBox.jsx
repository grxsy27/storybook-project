import React from 'react';
import './AlertBox.css';

export const AlertBox = ({ 
    title = "Notice", 
    message = "Your action was successful.", 
    disagreeText, // Optional: if undefined, only one button shows
    agreeText = "OK", 
    onDisagree, 
    onAgree 
}) => {
    return (
        <div className="alert-dialog-backdrop">
            <div className="alert-dialog-container">
                <div className="alert-dialog-content">
                    <h2 className="alert-dialog-title">{title}</h2>
                    <p className="alert-dialog-message">{message}</p>
                </div>
                <div className="alert-dialog-actions">
                    {/* Only render the second button if text is provided */}
                    {disagreeText && (
                        <button
                            className="alert-dialog-button alert-dialog-button--secondary"
                            onClick={onDisagree}
                        >
                            {disagreeText}
                        </button>
                    )}
                    <button
                        className="alert-dialog-button alert-dialog-button--primary"
                        onClick={onAgree}
                    >
                        {agreeText}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AlertBox;
import React from 'react';
import './AlertDialogBox.css';

export const AlertDialogBox = ({ title = "Use Google’s location service?", message = "Let Google help apps determine location. This means sending anonymous location data to Google, even when no apps are running.", disagreeText = "DISAGREE", agreeText = "AGREE", onDisagree, onAgree, }) => {
    return (
        <div className="alert-dialog-backdrop">
            <div className="alert-dialog-container">
                <div className="alert-dialog-content">
                    <h2 className="alert-dialog-title">{title}</h2>
                    <p className="alert-dialog-message">{message}</p>
                </div>
                <div className="alert-dialog-actions">
                    <button
                        className="alert-dialog-button alert-dialog-button--secondary"
                        onClick={onDisagree}
                    >
                        {disagreeText}
                    </button>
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

export default AlertDialogBox;
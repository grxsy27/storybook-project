import React, { useState, useEffect } from 'react';
import './Progress3.css';

export const Progress3 = ({ steps = 6, currentStep = 1 }) => {
    const [activeStep, setActiveStep] = useState(currentStep);

    // Sync state if the storybook prop changes
    useEffect(() => {
        setActiveStep(currentStep);
    }, [currentStep]);

    return (
        <div className="progress3-container">
            {Array.from({ length: steps }, (_, i) => {
                const stepNumber = i + 1;
                const isCompleted = stepNumber < activeStep;
                const isActive = stepNumber === activeStep;
                const isInactive = stepNumber > activeStep;

                return (
                    <div
                        key={stepNumber}
                        className={`progress3-pill ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''} ${isInactive ? 'inactive' : ''}`}
                        onClick={() => setActiveStep(stepNumber)}
                        title={`Step ${stepNumber}`}
                    />
                );
            })}
        </div>
    );
};

export default Progress3;
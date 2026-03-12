import React, { useState, useEffect } from 'react';
import './Progress2.css';

export const Progress2 = ({ steps = 4, currentStep = 1 }) => {
    const [activeStep, setActiveStep] = useState(currentStep);

    // Sync state if Storybook controls change the currentStep prop
    useEffect(() => {
        setActiveStep(currentStep);
    }, [currentStep]);

    return (
        <div className="progress-stepper">
            {Array.from({ length: steps }, (_, i) => {
                const stepNumber = i + 1;
                const isCompleted = stepNumber < activeStep;
                const isActive = stepNumber === activeStep;
                const isInactive = stepNumber > activeStep;

                return (
                    <React.Fragment key={stepNumber}>
                        {/* Circle Indicator */}
                        <div
                            className={`progress-step ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''} ${isInactive ? 'inactive' : ''}`}
                            onClick={() => setActiveStep(stepNumber)}
                            title={`Switch to step ${stepNumber}`}
                        />
                        
                        {/* Connecting Line */}
                        {stepNumber < steps && (
                            <div className={`progress-line ${isCompleted ? 'line-completed' : 'line-inactive'}`} />
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
};

export default Progress2;
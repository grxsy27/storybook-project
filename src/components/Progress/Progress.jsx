import React, { useState } from 'react';
import './Progress.css';

const CheckIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 8L6.5 11.5L13 5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const Progress = ({ steps = 3, currentStep = 1 }) => {
    const [activeStep, setActiveStep] = useState(currentStep);

    return (
        <div className="progress-stepper">
            {Array.from({ length: steps }, (_, i) => {
                const stepNumber = i + 1;
                const isCompleted = stepNumber < activeStep;
                const isActive = stepNumber === activeStep;
                const isInactive = stepNumber > activeStep;

                return (
                    <React.Fragment key={stepNumber}>
                        <div
                            className={`progress-step ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''} ${isInactive ? 'inactive' : ''}`}
                            onClick={() => setActiveStep(stepNumber)}
                            title={`Go to step ${stepNumber}`}
                        >
                            {isCompleted ? <CheckIcon /> : <span className="step-label">{stepNumber}</span>}
                        </div>
                        {stepNumber < steps && (
                            <div className={`progress-line ${isCompleted ? 'line-completed' : 'line-inactive'}`} />
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
};

export default Progress;

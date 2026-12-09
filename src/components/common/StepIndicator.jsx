import React, { memo } from 'react';

const StepIndicator = memo(function StepIndicator({
  totalSteps = 3,
  currentStep = 1,
}) {
  return (
    <div
      className="step-indicator"
      aria-label={`전체 ${totalSteps}단계 중 ${currentStep}단계`}
    >
      {Array.from({ length: totalSteps }, (_, idx) => {
        const stepNumber = idx + 1;
        return (
          <div
            key={stepNumber}
            className={`step-dot ${stepNumber === currentStep ? 'active' : ''}`}
          />
        );
      })}
    </div>
  );
});

export default StepIndicator;

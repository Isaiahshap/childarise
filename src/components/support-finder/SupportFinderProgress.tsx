'use client';

interface SupportFinderProgressProps {
  currentStep: number;
  totalSteps: number;
}

export function SupportFinderProgress({
  currentStep,
  totalSteps,
}: SupportFinderProgressProps) {
  return (
    <div className="finder-progress">
      <div className="finder-counter">
        <p className="section-label">Step {currentStep} of {totalSteps}</p>
        <p>
          {totalSteps - currentStep === 0
            ? 'Last question'
            : `${totalSteps - currentStep} remaining`}
        </p>
      </div>
      <progress
        value={currentStep}
        max={totalSteps}
        aria-label={`Step ${currentStep} of ${totalSteps}`}
      />
    </div>
  );
}

interface SupportFinderOptionProps {
  id: string;
  name: string;
  label: string;
  description?: string;
  selected: boolean;
  multi?: boolean;
  onSelect: () => void;
}

export function SupportFinderOption({
  id,
  name,
  label,
  description,
  selected,
  multi = false,
  onSelect,
}: SupportFinderOptionProps) {
  return (
    <label htmlFor={id} className="finder-choice">
      <input
        id={id}
        type={multi ? 'checkbox' : 'radio'}
        name={name}
        checked={selected}
        onChange={onSelect}
      />
      <span>
        {label}
        {description && <small>{description}</small>}
      </span>
    </label>
  );
}

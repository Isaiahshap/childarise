'use client';

import { cn } from '@/lib/utils';

interface SupportFinderProgressProps {
  currentStep: number;
  totalSteps: number;
}

export function SupportFinderProgress({
  currentStep,
  totalSteps,
}: SupportFinderProgressProps) {
  return (
    <div className="mb-8 md:mb-10">
      <div className="flex items-center justify-between gap-4 mb-4">
        <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-accent">
          Step {currentStep} of {totalSteps}
        </p>
        <p className="font-sans text-sm text-ink-soft">
          {totalSteps - currentStep === 0
            ? 'Last question'
            : `${totalSteps - currentStep} remaining`}
        </p>
      </div>

      <div
        className="flex gap-1.5"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={totalSteps}
        aria-valuenow={currentStep}
        aria-label={`Step ${currentStep} of ${totalSteps}`}
      >
        {Array.from({ length: totalSteps }, (_, index) => {
          const step = index + 1;
          const complete = step < currentStep;
          const active = step === currentStep;

          return (
            <div
              key={step}
              className={cn(
                'h-1.5 flex-1 transition-colors duration-300 motion-reduce:transition-none',
                complete || active ? 'bg-accent' : 'bg-paper-deep'
              )}
              aria-hidden="true"
            />
          );
        })}
      </div>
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
    <label
      htmlFor={id}
      className={cn(
        'group relative flex items-start gap-3.5 border-2 px-4 py-4 md:px-5 md:py-5 cursor-pointer transition-colors min-h-[3.5rem]',
        'focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2 focus-within:ring-offset-paper',
        selected
          ? 'border-accent bg-accent-light/50 shadow-[inset_3px_0_0_0_var(--color-accent)]'
          : 'border-border bg-paper hover:border-accent/35 hover:bg-paper-warm'
      )}
    >
      <span
        className={cn(
          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors',
          multi ? '' : 'rounded-full',
          selected
            ? 'border-accent bg-accent text-paper'
            : 'border-border bg-paper group-hover:border-accent/50'
        )}
        aria-hidden="true"
      >
        {selected ? (
          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" aria-hidden="true">
            <path
              d="M2.5 6.2 4.8 8.5 9.5 3.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : null}
      </span>

      <input
        id={id}
        type={multi ? 'checkbox' : 'radio'}
        name={name}
        checked={selected}
        onChange={onSelect}
        className="sr-only"
      />

      <span className="min-w-0 flex-1">
        <span
          className={cn(
            'block font-sans text-base font-medium leading-snug',
            selected ? 'text-ink' : 'text-ink-muted group-hover:text-ink'
          )}
        >
          {label}
        </span>
        {description ? (
          <span className="block font-sans text-sm text-ink-soft mt-1.5 leading-relaxed">
            {description}
          </span>
        ) : null}
      </span>
    </label>
  );
}

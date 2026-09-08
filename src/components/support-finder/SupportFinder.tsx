'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { trackEvent } from '@/lib/analytics';
import {
  answersAreComplete,
  finderQuestions,
  getSupportRecommendations,
  type FinderAnswers,
  type QuestionId,
  type SupportNeed,
} from '@/data/supportFinder';
import {
  answersToSearchParams,
  emptyAnswers,
  parseAnswersFromSearchParams,
} from '@/data/supportFinder/urlState';
import { SupportFinderProgress, SupportFinderOption } from './SupportFinderProgress';
import { SupportFinderResults } from './SupportFinderResults';

type Phase = 'questions' | 'results';

function getAnswerForQuestion(
  answers: FinderAnswers,
  id: QuestionId
): string | string[] | undefined {
  switch (id) {
    case 'role':
      return answers.role;
    case 'seekingFor':
      return answers.seekingFor;
    case 'situation':
      return answers.situation;
    case 'needs':
      return answers.needs;
    case 'location':
      return answers.location;
    case 'urgency':
      return answers.urgency;
    case 'nextAction':
      return answers.nextAction;
    default:
      return undefined;
  }
}

function questionIsAnswered(answers: FinderAnswers, id: QuestionId, required?: boolean): boolean {
  const value = getAnswerForQuestion(answers, id);
  if (id === 'needs') {
    return Array.isArray(value) && value.length > 0;
  }
  if (!required && id === 'nextAction') {
    return true;
  }
  return Boolean(value);
}

export function SupportFinder() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const baseId = useId();
  const liveRegionRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  const initial = useMemo(
    () => parseAnswersFromSearchParams(new URLSearchParams(searchParams.toString())),
    // Only hydrate from URL on first mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const [phase, setPhase] = useState<Phase>(
    initial.showResults ? 'results' : 'questions'
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<FinderAnswers>(initial.answers);
  const [error, setError] = useState<string | null>(null);
  const [stepKey, setStepKey] = useState(0);

  const totalSteps = finderQuestions.length;
  const currentQuestion = finderQuestions[stepIndex];
  const isYoungPerson = answers.role === 'young-person';

  const syncUrl = useCallback(
    (nextAnswers: FinderAnswers, view: 'form' | 'results') => {
      const params = answersToSearchParams(nextAnswers, view);
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router]
  );

  useEffect(() => {
    if (phase === 'questions' && !startedRef.current && !initial.showResults) {
      startedRef.current = true;
      trackEvent('support_finder_started');
    }
  }, [phase, initial.showResults]);

  useEffect(() => {
    if (phase === 'results' && answersAreComplete(answers)) {
      trackEvent('support_finder_completed');
    }
  }, [phase, answers]);

  useEffect(() => {
    if (!liveRegionRef.current) return;
    if (phase === 'questions' && currentQuestion) {
      liveRegionRef.current.textContent = `Step ${stepIndex + 1} of ${totalSteps}: ${
        isYoungPerson && currentQuestion.youngPersonTitle
          ? currentQuestion.youngPersonTitle
          : currentQuestion.title
      }`;
    } else if (phase === 'results') {
      liveRegionRef.current.textContent = 'Your personalized support recommendations are ready.';
    }
  }, [phase, stepIndex, currentQuestion, totalSteps, isYoungPerson]);

  const setSingleAnswer = (id: QuestionId, value: string) => {
    setAnswers((prev) => {
      const next = { ...prev };
      switch (id) {
        case 'role':
          next.role = value as FinderAnswers['role'];
          break;
        case 'seekingFor':
          next.seekingFor = value as FinderAnswers['seekingFor'];
          break;
        case 'situation':
          next.situation = value as FinderAnswers['situation'];
          break;
        case 'location':
          next.location = value as FinderAnswers['location'];
          break;
        case 'urgency':
          next.urgency = value as FinderAnswers['urgency'];
          break;
        case 'nextAction':
          next.nextAction = value as FinderAnswers['nextAction'];
          break;
        default:
          break;
      }
      return next;
    });
    setError(null);
  };

  const toggleNeed = (value: SupportNeed) => {
    setAnswers((prev) => {
      const exists = prev.needs.includes(value);
      let needs: SupportNeed[];

      if (value === 'unsure') {
        needs = exists ? [] : ['unsure'];
      } else if (exists) {
        needs = prev.needs.filter((n) => n !== value);
      } else {
        needs = [...prev.needs.filter((n) => n !== 'unsure'), value];
      }

      return { ...prev, needs };
    });
    setError(null);
  };

  const goBack = () => {
    setError(null);
    if (stepIndex === 0) return;
    setStepIndex((i) => i - 1);
    setStepKey((k) => k + 1);
  };

  const goContinue = () => {
    if (!currentQuestion) return;

    const required = currentQuestion.required !== false;
    if (required && !questionIsAnswered(answers, currentQuestion.id, required)) {
      setError(
        currentQuestion.multi
          ? 'Please select at least one option to continue.'
          : 'Please select an option to continue.'
      );
      return;
    }

    trackEvent('support_finder_step_completed', {
      step_id: currentQuestion.id,
      step_number: stepIndex + 1,
    });

    if (stepIndex >= totalSteps - 1) {
      if (!answersAreComplete(answers)) {
        setError('Please complete the required questions before viewing results.');
        return;
      }
      setPhase('results');
      syncUrl(answers, 'results');
      setStepKey((k) => k + 1);
      return;
    }

    setStepIndex((i) => i + 1);
    setError(null);
    setStepKey((k) => k + 1);
  };

  const restart = () => {
    const cleared = emptyAnswers();
    setAnswers(cleared);
    setPhase('questions');
    setStepIndex(0);
    setError(null);
    setStepKey((k) => k + 1);
    startedRef.current = false;
    router.replace(pathname, { scroll: false });
  };

  const result = useMemo(
    () => (answersAreComplete(answers) ? getSupportRecommendations(answers) : null),
    [answers]
  );

  const questionTitle =
    isYoungPerson && currentQuestion?.youngPersonTitle
      ? currentQuestion.youngPersonTitle
      : currentQuestion?.title;

  const questionDescription =
    isYoungPerson && currentQuestion?.youngPersonDescription
      ? currentQuestion.youngPersonDescription
      : currentQuestion?.description;

  const options = useMemo(() => {
    if (!currentQuestion) return [];
    if (currentQuestion.id === 'seekingFor' && isYoungPerson) {
      return currentQuestion.options.map((option) => {
        if (option.value === 'myself') {
          return { ...option, label: 'Myself' };
        }
        if (option.value === 'child') {
          return { ...option, label: 'Another child or young person' };
        }
        return option;
      });
    }
    return currentQuestion.options;
  }, [currentQuestion, isYoungPerson]);

  const useTwoColumn =
    Boolean(currentQuestion) &&
    !currentQuestion?.multi &&
    options.every((option) => !option.description) &&
    options.length >= 4;

  return (
    <div>
      <div ref={liveRegionRef} className="sr-only" aria-live="polite" aria-atomic="true" />

      {phase === 'questions' && currentQuestion && (
        <div className="border border-border bg-paper overflow-hidden">
          {stepIndex === 0 && (
            <div className="border-b border-border bg-paper-deep/30 px-6 py-5 md:px-8 md:py-6 lg:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
                <div className="lg:col-span-8">
                  <span className="section-label mb-3">Support finder</span>
                  <p className="font-serif text-xl md:text-2xl text-ink leading-snug mb-2">
                    Not sure where to start? Answer a few questions and we&apos;ll point you toward
                    support that may fit.
                  </p>
                  <p className="prose-reading text-[0.9375rem] mb-0 max-w-2xl">
                    Recommendations are a starting point only. They do not replace emergency,
                    medical, legal, or mental health services.
                  </p>
                </div>
                <div className="lg:col-span-4 lg:pt-8">
                  <ul className="space-y-2 font-sans text-sm text-ink-soft">
                    <li className="pl-3 border-l-2 border-accent/30">No email required</li>
                    <li className="pl-3 border-l-2 border-accent/30">About 2 minutes</li>
                    <li className="pl-3 border-l-2 border-accent/30">Private — nothing sensitive stored</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          <div key={stepKey} className="p-6 md:p-8 lg:p-10 animate-fade-in">
            <SupportFinderProgress currentStep={stepIndex + 1} totalSteps={totalSteps} />

            <fieldset className="min-w-0">
              <legend className="mb-2 w-full">
                <h2 className="text-2xl md:text-[1.875rem] lg:text-[2.125rem] leading-snug max-w-2xl">
                  {questionTitle}
                </h2>
              </legend>
              {questionDescription ? (
                <p className="prose-reading mb-6 md:mb-8 max-w-2xl">{questionDescription}</p>
              ) : (
                <div className="mb-6 md:mb-8" />
              )}

              <div
                className={
                  useTwoColumn
                    ? 'grid grid-cols-1 sm:grid-cols-2 gap-3'
                    : 'grid grid-cols-1 gap-3'
                }
                role={currentQuestion.multi ? 'group' : undefined}
              >
                {options.map((option) => {
                  const selected = currentQuestion.multi
                    ? answers.needs.includes(option.value as SupportNeed)
                    : getAnswerForQuestion(answers, currentQuestion.id) === option.value;

                  return (
                    <SupportFinderOption
                      key={option.value}
                      id={`${baseId}-${currentQuestion.id}-${option.value}`}
                      name={`${baseId}-${currentQuestion.id}`}
                      label={option.label}
                      description={option.description}
                      selected={Boolean(selected)}
                      multi={currentQuestion.multi}
                      onSelect={() => {
                        if (currentQuestion.multi) {
                          toggleNeed(option.value as SupportNeed);
                        } else {
                          setSingleAnswer(currentQuestion.id, option.value);
                        }
                      }}
                    />
                  );
                })}
              </div>
            </fieldset>

            {error ? (
              <p
                className="mt-5 font-sans text-sm text-red-800 border border-red-300/80 bg-red-50 px-4 py-3"
                role="alert"
              >
                {error}
              </p>
            ) : null}

            <div className="mt-8 pt-6 border-t border-border flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
              <button
                type="button"
                className="btn-ghost justify-center disabled:opacity-40 disabled:pointer-events-none"
                onClick={goBack}
                disabled={stepIndex === 0}
                aria-disabled={stepIndex === 0}
              >
                Back
              </button>
              <button type="button" className="btn-primary justify-center min-w-[10rem]" onClick={goContinue}>
                {stepIndex >= totalSteps - 1 ? 'See recommendations' : 'Continue'}
              </button>
            </div>
          </div>
        </div>
      )}

      {phase === 'results' && result && (
        <SupportFinderResults result={result} onRestart={restart} />
      )}

      {phase === 'results' && !result && (
        <div className="border border-border bg-paper p-6 md:p-8">
          <p className="prose-reading mb-6">
            We couldn&apos;t build recommendations from the current answers. Please start again.
          </p>
          <button type="button" className="btn-primary" onClick={restart}>
            Start over
          </button>
        </div>
      )}
    </div>
  );
}

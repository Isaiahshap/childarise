import type {
  FinderAnswers,
  LocationOption,
  NextAction,
  SeekingFor,
  Situation,
  SupportNeed,
  Urgency,
  UserRole,
} from './types';
import { answersAreComplete } from './getRecommendations';

const emptyAnswers = (): FinderAnswers => ({
  needs: [],
});

const roleValues = new Set<UserRole>([
  'caregiver',
  'young-person',
  'school-staff',
  'community-org',
  'family-supporter',
  'unsure',
]);

const seekingValues = new Set<SeekingFor>([
  'child',
  'family',
  'students',
  'multiple',
  'myself',
  'exploring',
]);

const situationValues = new Set<Situation>([
  'currently-incarcerated',
  'previously-incarcerated',
  'soon',
  'complicated',
  'behalf-of-others',
]);

const needValues = new Set<SupportNeed>([
  'emotional',
  'mentorship',
  'school',
  'navigation',
  'caregiver',
  'family-connection',
  'enrichment',
  'school-partnership',
  'community-partnership',
  'advocacy',
  'unsure',
]);

const locationValues = new Set<LocationOption>([
  'nashville',
  'middle-tn',
  'elsewhere-tn',
  'outside-tn',
  'unsure',
]);

const urgencyValues = new Set<Urgency>([
  'right-away',
  'few-days',
  'planning',
  'information',
]);

const nextActionValues = new Set<NextAction>([
  'talk',
  'resource',
  'programs',
  'school-partnership',
  'refer',
  'recommendations',
]);

function pick<T extends string>(value: string | null, allowed: Set<T>): T | undefined {
  if (!value) return undefined;
  return allowed.has(value as T) ? (value as T) : undefined;
}

export function parseAnswersFromSearchParams(
  params: URLSearchParams
): { answers: FinderAnswers; showResults: boolean } {
  const answers: FinderAnswers = emptyAnswers();

  answers.role = pick(params.get('who'), roleValues);
  answers.seekingFor = pick(params.get('for'), seekingValues);
  answers.situation = pick(params.get('situation'), situationValues);
  answers.location = pick(params.get('where'), locationValues);
  answers.urgency = pick(params.get('when'), urgencyValues);
  answers.nextAction = pick(params.get('next'), nextActionValues);

  const needsParam = params.get('needs');
  if (needsParam) {
    answers.needs = needsParam
      .split(',')
      .map((part) => part.trim())
      .filter((part): part is SupportNeed => needValues.has(part as SupportNeed));
  }

  const showResults =
    params.get('view') === 'results' && answersAreComplete(answers);

  return { answers, showResults };
}

export function answersToSearchParams(answers: FinderAnswers, view: 'results' | 'form'): URLSearchParams {
  const params = new URLSearchParams();

  if (answers.role) params.set('who', answers.role);
  if (answers.seekingFor) params.set('for', answers.seekingFor);
  if (answers.situation) params.set('situation', answers.situation);
  if (answers.needs.length > 0) params.set('needs', answers.needs.join(','));
  if (answers.location) params.set('where', answers.location);
  if (answers.urgency) params.set('when', answers.urgency);
  if (answers.nextAction) params.set('next', answers.nextAction);
  if (view === 'results') params.set('view', 'results');

  return params;
}

export { emptyAnswers };

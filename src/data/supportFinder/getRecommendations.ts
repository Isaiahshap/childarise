import { primaryRecommendations } from './recommendations';
import { supportNeedLabels } from './questions';
import { supportFinderResources } from './resources';
import type {
  FinderAnswers,
  PrimaryRecommendationProfile,
  RecommendationResult,
  SupportNeed,
  SupportResource,
} from './types';

type Matchable = string;

function listMatches(
  haystack: readonly Matchable[],
  needle: Matchable | undefined,
  options?: { tennesseeGeo?: boolean }
): boolean {
  if (!needle) return haystack.includes('all');
  if (haystack.includes('all')) return true;
  if (haystack.includes(needle)) return true;

  if (options?.tennesseeGeo && haystack.includes('tennessee')) {
    return (
      needle === 'nashville' ||
      needle === 'middle-tn' ||
      needle === 'elsewhere-tn' ||
      needle === 'unsure'
    );
  }

  return false;
}

function needsPhrase(needs: SupportNeed[]): string {
  const meaningful = needs.filter((n) => n !== 'unsure');
  const labels = (meaningful.length > 0 ? meaningful : needs).map(
    (n) => supportNeedLabels[n]
  );

  if (labels.length === 0) return 'finding a starting point';
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} and ${labels[1]}`;
  return `${labels.slice(0, -1).join(', ')}, and ${labels[labels.length - 1]}`;
}

function scorePrimary(
  profile: PrimaryRecommendationProfile,
  answers: FinderAnswers
): number {
  let score = profile.priority;

  if (answers.role && listMatches(profile.audiences, answers.role)) {
    score += 2;
  } else if (!profile.audiences.includes('all')) {
    score -= 8;
  }

  if (answers.seekingFor && listMatches(profile.seekingFor, answers.seekingFor)) {
    score += 2;
  } else if (!profile.seekingFor.includes('all')) {
    score -= 4;
  }

  const needHits = answers.needs.filter((need) =>
    listMatches(profile.supportNeeds, need)
  ).length;
  score += needHits * 3;

  if (answers.needs.includes('unsure') && profile.supportNeeds.includes('unsure')) {
    score += 1;
  }

  if (answers.nextAction && listMatches(profile.nextActions, answers.nextAction)) {
    score += 2;
  }

  if (answers.situation && listMatches(profile.situations, answers.situation)) {
    score += 1;
  }

  if (answers.location && listMatches(profile.geography, answers.location, { tennesseeGeo: true })) {
    score += 1;
  }

  if (answers.role === 'school-staff' && profile.id === 'school-partnership') {
    score += 12;
  }
  if (answers.role === 'community-org' && profile.id === 'community-partnership') {
    score += 12;
  }
  if (
    (answers.role === 'caregiver' || answers.seekingFor === 'family') &&
    profile.id === 'caregiver-support' &&
    answers.needs.some((n) =>
      ['caregiver', 'navigation', 'advocacy', 'unsure'].includes(n)
    )
  ) {
    score += 8;
  }
  if (answers.needs.includes('emotional') && profile.id === 'emotional-support') {
    score += 10;
  }
  if (
    answers.needs.some((n) => n === 'mentorship' || n === 'enrichment') &&
    profile.id === 'mentorship-enrichment'
  ) {
    score += 10;
  }
  if (
    answers.needs.includes('family-connection') &&
    profile.id === 'family-connection'
  ) {
    score += 10;
  }
  if (
    answers.needs.some((n) => n === 'school' || n === 'school-partnership') &&
    (profile.id === 'academic-support' || profile.id === 'school-partnership')
  ) {
    score += 8;
  }
  if (answers.nextAction === 'resource' && profile.id === 'explore-resources') {
    score += 10;
  }
  if (answers.nextAction === 'talk' && profile.id === 'connect-child-arise') {
    score += 6;
  }
  if (answers.urgency === 'information' && profile.id === 'explore-resources') {
    score += 4;
  }

  return score;
}

function scoreResource(resource: SupportResource, answers: FinderAnswers): number {
  let score = 0;

  const needHits = answers.needs.filter((need) =>
    listMatches(resource.supportNeeds, need)
  ).length;
  score += needHits * 3;

  if (answers.role && listMatches(resource.audiences, answers.role)) {
    score += 2;
  } else if (!resource.audiences.includes('all')) {
    return 0;
  }

  if (answers.seekingFor && listMatches(resource.seekingFor, answers.seekingFor)) {
    score += 2;
  }

  if (
    answers.location &&
    listMatches(resource.geography, answers.location, { tennesseeGeo: true })
  ) {
    score += 1;
  }

  if (answers.urgency && listMatches(resource.urgency, answers.urgency)) {
    score += 1;
  }

  score += Math.round(resource.priority / 25);

  if (
    (answers.nextAction === 'talk' || answers.nextAction === 'refer') &&
    resource.type === 'contact'
  ) {
    score += 4;
  }

  if (answers.nextAction === 'resource' && resource.url.includes('/about/resources')) {
    score += 3;
  }

  if (
    answers.nextAction === 'school-partnership' &&
    (resource.id === 'about-child-arise' || resource.id === 'services-overview')
  ) {
    score += 2;
  }

  return score;
}

export function getSupportRecommendations(
  answers: FinderAnswers
): RecommendationResult {
  const rankedPrimary = [...primaryRecommendations]
    .map((profile) => ({ profile, score: scorePrimary(profile, answers) }))
    .sort((a, b) => b.score - a.score);

  const best =
    rankedPrimary[0]?.profile ??
    primaryRecommendations[primaryRecommendations.length - 1];

  const why = best.whyTemplate.replace('{needs}', needsPhrase(answers.needs));

  const secondary = supportFinderResources
    .map((resource) => ({
      ...resource,
      score: scoreResource(resource, answers),
    }))
    .filter((resource) => resource.score > 0)
    .sort((a, b) => b.score - a.score || b.priority - a.priority)
    .filter((resource) => {
      const primaryBases = new Set(
        best.nextSteps.map((step) => step.href.split('#')[0])
      );
      if (resource.type === 'contact') return true;
      if (primaryBases.has(resource.url.split('#')[0]) && resource.score < 8) {
        return false;
      }
      return true;
    })
    .slice(0, 5);

  return {
    primary: {
      id: best.id,
      title: best.title,
      why,
      nextSteps: best.nextSteps.slice(0, 4),
    },
    secondary,
    showUrgencyNotice: answers.urgency === 'right-away',
    showOutOfStateNote: answers.location === 'outside-tn',
  };
}

export function answersAreComplete(answers: FinderAnswers): boolean {
  return Boolean(
    answers.role &&
      answers.seekingFor &&
      answers.situation &&
      answers.needs.length > 0 &&
      answers.location &&
      answers.urgency
  );
}

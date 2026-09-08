export type UserRole =
  | 'caregiver'
  | 'young-person'
  | 'school-staff'
  | 'community-org'
  | 'family-supporter'
  | 'unsure';

export type SeekingFor =
  | 'child'
  | 'family'
  | 'students'
  | 'multiple'
  | 'myself'
  | 'exploring';

export type Situation =
  | 'currently-incarcerated'
  | 'previously-incarcerated'
  | 'soon'
  | 'complicated'
  | 'behalf-of-others';

export type SupportNeed =
  | 'emotional'
  | 'mentorship'
  | 'school'
  | 'navigation'
  | 'caregiver'
  | 'family-connection'
  | 'enrichment'
  | 'school-partnership'
  | 'community-partnership'
  | 'advocacy'
  | 'unsure';

export type LocationOption =
  | 'nashville'
  | 'middle-tn'
  | 'elsewhere-tn'
  | 'outside-tn'
  | 'unsure';

export type Urgency =
  | 'right-away'
  | 'few-days'
  | 'planning'
  | 'information';

export type NextAction =
  | 'talk'
  | 'resource'
  | 'programs'
  | 'school-partnership'
  | 'refer'
  | 'recommendations';

export interface FinderAnswers {
  role?: UserRole;
  seekingFor?: SeekingFor;
  situation?: Situation;
  needs: SupportNeed[];
  location?: LocationOption;
  urgency?: Urgency;
  nextAction?: NextAction;
}

export type QuestionId =
  | 'role'
  | 'seekingFor'
  | 'situation'
  | 'needs'
  | 'location'
  | 'urgency'
  | 'nextAction';

export interface QuestionOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
}

export interface FinderQuestion {
  id: QuestionId;
  title: string;
  /** Optional alternate title when the visitor is a young person */
  youngPersonTitle?: string;
  description?: string;
  youngPersonDescription?: string;
  multi?: boolean;
  required?: boolean;
  options: QuestionOption[];
}

export type ResourceType =
  | 'program'
  | 'page'
  | 'external'
  | 'contact'
  | 'partnership';

export interface SupportResource {
  id: string;
  title: string;
  description: string;
  url: string;
  external?: boolean;
  audiences: Array<UserRole | 'all'>;
  seekingFor: Array<SeekingFor | 'all'>;
  supportNeeds: Array<SupportNeed | 'all'>;
  geography: Array<LocationOption | 'all' | 'tennessee'>;
  urgency: Array<Urgency | 'all'>;
  priority: number;
  type: ResourceType;
}

export interface NextStep {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface PrimaryRecommendationProfile {
  id: string;
  title: string;
  /** Short template; {needs} is replaced with a plain-language needs phrase */
  whyTemplate: string;
  audiences: Array<UserRole | 'all'>;
  seekingFor: Array<SeekingFor | 'all'>;
  supportNeeds: Array<SupportNeed | 'all'>;
  nextActions: Array<NextAction | 'all'>;
  situations: Array<Situation | 'all'>;
  geography: Array<LocationOption | 'all' | 'tennessee'>;
  priority: number;
  nextSteps: NextStep[];
}

export interface RecommendationResult {
  primary: {
    id: string;
    title: string;
    why: string;
    nextSteps: NextStep[];
  };
  secondary: Array<SupportResource & { score: number }>;
  showUrgencyNotice: boolean;
  showOutOfStateNote: boolean;
}

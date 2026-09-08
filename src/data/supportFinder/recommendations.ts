import type { PrimaryRecommendationProfile } from './types';

/**
 * Primary recommendation profiles based on Child Arise Tennessee's
 * actual pillars and services described on the site.
 * Language emphasizes connection and coordination — not direct clinical care.
 */
export const primaryRecommendations: PrimaryRecommendationProfile[] = [
  {
    id: 'school-partnership',
    title: 'School partnership support may be the best place to start',
    whyTemplate:
      'You indicated a school or educator perspective and interest in {needs}. Child Arise partners with schools to support students impacted by parental incarceration through student groups, school collaboration, and coordinated access to resources.',
    audiences: ['school-staff', 'community-org', 'unsure'],
    seekingFor: ['students', 'child', 'multiple', 'exploring'],
    supportNeeds: ['school-partnership', 'school', 'emotional', 'advocacy', 'unsure'],
    nextActions: ['school-partnership', 'refer', 'talk', 'programs', 'all'],
    situations: ['all'],
    geography: ['all'],
    priority: 95,
    nextSteps: [
      {
        label: 'Contact Child Arise about school partnership',
        href: '/contact',
        description: 'Share what you are seeing at school — we can talk through collaboration options.',
      },
      {
        label: 'Explore our services',
        href: '/services',
        description: 'See how student support, caregiver connection, and resource coordination fit together.',
      },
      {
        label: 'Learn about Child Arise',
        href: '/about',
        description: 'Read our mission, four pillars, and approach to school partnership.',
      },
      {
        label: 'Browse family resources',
        href: '/about/resources',
        description: 'Trusted Tennessee resources you can share with caregivers and families.',
      },
    ],
  },
  {
    id: 'community-partnership',
    title: 'Community partnership or referral support may be most relevant',
    whyTemplate:
      'You are exploring partnership or referral pathways related to {needs}. Child Arise works alongside community organizations to help connect children and families impacted by parental incarceration with appropriate support.',
    audiences: ['community-org', 'school-staff', 'family-supporter', 'unsure'],
    seekingFor: ['multiple', 'family', 'child', 'students', 'exploring'],
    supportNeeds: ['community-partnership', 'navigation', 'advocacy', 'unsure'],
    nextActions: ['refer', 'talk', 'school-partnership', 'programs', 'all'],
    situations: ['all'],
    geography: ['all'],
    priority: 90,
    nextSteps: [
      {
        label: 'Start a partnership conversation',
        href: '/contact',
        description: 'Tell us about your organization and the families or schools you serve.',
      },
      {
        label: 'Get involved as a partner',
        href: '/get-involved',
        description: 'Learn how schools, faith communities, and nonprofits collaborate with us.',
      },
      {
        label: 'Review our services',
        href: '/services',
        description: 'Understand the supports we help coordinate for children and caregivers.',
      },
      {
        label: 'Share trusted resources',
        href: '/about/resources',
        description: 'Tennessee kinship, wellbeing, visitation, and reentry resources.',
      },
    ],
  },
  {
    id: 'caregiver-support',
    title: 'Caregiver support and resource navigation may be most relevant',
    whyTemplate:
      'You mentioned needing help with {needs}. Caregivers are essential to a child’s stability — Child Arise prioritizes caregiver connection, information sharing, and access to trusted community resources.',
    audiences: ['caregiver', 'family-supporter', 'unsure', 'community-org'],
    seekingFor: ['family', 'child', 'myself', 'multiple', 'exploring'],
    supportNeeds: ['caregiver', 'navigation', 'advocacy', 'unsure'],
    nextActions: ['talk', 'resource', 'programs', 'recommendations', 'all'],
    situations: ['all'],
    geography: ['all'],
    priority: 88,
    nextSteps: [
      {
        label: 'Contact Child Arise',
        href: '/contact',
        description: 'Request support or ask about caregiver connection and resource navigation.',
      },
      {
        label: 'Explore caregiver & household support',
        href: '/services',
        description: 'Learn how we help families find practical community resources.',
      },
      {
        label: 'View kinship and caregiver resources',
        href: '/about/resources#caregiver-support',
        description: 'Tennessee Relative Caregiver Program and related kinship supports.',
      },
      {
        label: 'Browse child & family wellbeing resources',
        href: '/about/resources#child-family-wellbeing',
        description: 'Statewide directories and care coordination hubs.',
      },
    ],
  },
  {
    id: 'emotional-support',
    title: 'Emotional support connections may be a good place to start',
    whyTemplate:
      'You selected interest in {needs}. Child Arise works to identify needs, reduce barriers, and connect children and families to appropriate mental health resources through schools and community partners — rather than providing clinical services directly.',
    audiences: ['caregiver', 'young-person', 'family-supporter', 'school-staff', 'unsure'],
    seekingFor: ['child', 'myself', 'family', 'students', 'exploring'],
    supportNeeds: ['emotional', 'advocacy', 'unsure'],
    nextActions: ['talk', 'programs', 'resource', 'recommendations', 'all'],
    situations: ['all'],
    geography: ['all'],
    priority: 86,
    nextSteps: [
      {
        label: 'Request support from Child Arise',
        href: '/contact',
        description: 'We can help talk through connection options with trusted partners.',
      },
      {
        label: 'Read about emotional & mental health support',
        href: '/services',
        description: 'See how we coordinate counseling connections and school-based collaboration.',
      },
      {
        label: 'Explore mental health & trauma resources',
        href: '/about/resources#mental-health-trauma',
        description: 'Tennessee research and trauma-informed learning topics.',
      },
      {
        label: 'Child & family wellbeing directory',
        href: '/about/resources#child-family-wellbeing',
        description: 'KidCentral TN and related statewide resource hubs.',
      },
    ],
  },
  {
    id: 'mentorship-enrichment',
    title: 'Mentorship and enrichment opportunities may be relevant',
    whyTemplate:
      'You are looking for {needs}. Child Arise develops mentorship, life-skills, and enrichment programming — often in partnership with schools and community organizations as capacity allows.',
    audiences: ['caregiver', 'young-person', 'school-staff', 'family-supporter', 'unsure'],
    seekingFor: ['child', 'myself', 'students', 'family', 'exploring'],
    supportNeeds: ['mentorship', 'enrichment', 'unsure'],
    nextActions: ['programs', 'talk', 'recommendations', 'all'],
    situations: ['all'],
    geography: ['all'],
    priority: 84,
    nextSteps: [
      {
        label: 'Ask about mentorship or enrichment',
        href: '/contact',
        description: 'We can share what is available and how families or schools can connect.',
      },
      {
        label: 'Explore mentorship & enrichment services',
        href: '/services',
        description: 'Learn about mentorship programming and enrichment opportunities in development.',
      },
      {
        label: 'Get involved',
        href: '/get-involved',
        description: 'Volunteer or partner to help expand positive adult support for youth.',
      },
      {
        label: 'Family resources guide',
        href: '/about/resources',
        description: 'Additional community supports for children and caregivers.',
      },
    ],
  },
  {
    id: 'family-connection',
    title: 'Family connection support may be a helpful starting point',
    whyTemplate:
      'You mentioned {needs}. Maintaining healthy family connections is critical for children impacted by incarceration. Child Arise explores supportive strategies — in partnership with existing providers — that help families stay connected.',
    audiences: ['caregiver', 'family-supporter', 'young-person', 'unsure', 'community-org'],
    seekingFor: ['family', 'child', 'myself', 'exploring'],
    supportNeeds: ['family-connection', 'caregiver', 'advocacy', 'unsure'],
    nextActions: ['talk', 'resource', 'programs', 'recommendations', 'all'],
    situations: [
      'currently-incarcerated',
      'previously-incarcerated',
      'soon',
      'complicated',
      'all',
    ],
    geography: ['all'],
    priority: 82,
    nextSteps: [
      {
        label: 'Contact Child Arise',
        href: '/contact',
        description: 'Ask about family connection guidance and community partner referrals.',
      },
      {
        label: 'Family connection services overview',
        href: '/services',
        description: 'How we help families explore visitation access, communication, and bonding supports.',
      },
      {
        label: 'Maintaining family connections resources',
        href: '/about/resources#family-connections',
        description: 'Visitation programs and guidance on preparing children for visits.',
      },
      {
        label: 'Reentry & parent support resources',
        href: '/about/resources#reentry-parent-support',
        description: 'Tennessee reentry and child support re-entry resources.',
      },
    ],
  },
  {
    id: 'academic-support',
    title: 'School and academic support coordination may be most relevant',
    whyTemplate:
      'You selected interest in {needs}. Child Arise supports academic success by helping families and schools identify gaps, navigate systems, and access educational resources through advocacy and partnership.',
    audiences: ['caregiver', 'school-staff', 'family-supporter', 'young-person', 'unsure'],
    seekingFor: ['child', 'students', 'myself', 'family', 'exploring'],
    supportNeeds: ['school', 'advocacy', 'school-partnership', 'unsure'],
    nextActions: ['programs', 'talk', 'school-partnership', 'recommendations', 'all'],
    situations: ['all'],
    geography: ['all'],
    priority: 80,
    nextSteps: [
      {
        label: 'Request academic support coordination',
        href: '/contact',
        description: 'Tell us what school or learning challenges you are navigating.',
      },
      {
        label: 'Academic & college support overview',
        href: '/services',
        description: 'How we help with educational advocacy and resource navigation.',
      },
      {
        label: 'About our school collaboration pillar',
        href: '/about',
        description: 'Learn how we work alongside school staff to strengthen student support.',
      },
      {
        label: 'Wellbeing and education resource hubs',
        href: '/about/resources#child-family-wellbeing',
        description: 'KidCentral TN and statewide youth resource directories.',
      },
    ],
  },
  {
    id: 'explore-resources',
    title: 'Exploring the family resources guide may be a good starting point',
    whyTemplate:
      'You are mainly looking for information related to {needs}. Our family resources guide gathers trusted Tennessee supports for caregivers, children, and parents — complementary to what Child Arise helps coordinate.',
    audiences: ['all'],
    seekingFor: ['exploring', 'family', 'multiple', 'all'],
    supportNeeds: ['navigation', 'unsure', 'advocacy', 'all'],
    nextActions: ['resource', 'recommendations', 'all'],
    situations: ['behalf-of-others', 'complicated', 'all'],
    geography: ['all'],
    priority: 70,
    nextSteps: [
      {
        label: 'Open the family resources guide',
        href: '/about/resources',
        description: 'Kinship care, wellbeing, family connection, reentry, and trauma resources.',
      },
      {
        label: 'Contact us if you need help finding something',
        href: '/contact',
        description: 'We are happy to point you toward a relevant starting point.',
      },
      {
        label: 'Review Child Arise services',
        href: '/services',
        description: 'See where our programs and coordination may also fit.',
      },
    ],
  },
  {
    id: 'connect-child-arise',
    title: 'Start by connecting with Child Arise',
    whyTemplate:
      'Based on what you shared about {needs}, talking with our team may be the clearest next step. Child Arise helps connect children and families impacted by parental incarceration with support, schools, community partners, and trusted resources across Tennessee.',
    audiences: ['all'],
    seekingFor: ['all'],
    supportNeeds: ['all'],
    nextActions: ['talk', 'refer', 'recommendations', 'programs', 'all'],
    situations: ['all'],
    geography: ['all'],
    priority: 50,
    nextSteps: [
      {
        label: 'Contact Child Arise',
        href: '/contact',
        description: 'Send a message or call — we typically respond within one business day.',
      },
      {
        label: 'Explore our services',
        href: '/services',
        description: 'See the areas of support we help coordinate for children and caregivers.',
      },
      {
        label: 'Browse family resources',
        href: '/about/resources',
        description: 'Trusted Tennessee resources for kinship care, wellbeing, visits, and reentry.',
      },
      {
        label: 'Learn about Child Arise',
        href: '/about',
        description: 'Our mission, pillars, and approach to supporting impacted students and families.',
      },
    ],
  },
];

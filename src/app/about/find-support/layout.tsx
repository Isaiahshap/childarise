import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Find Support',
  description:
    'Answer a few questions to find Child Arise Tennessee programs, resources, and next steps for children and families impacted by parental incarceration.',
  keywords: [
    'find support',
    'parental incarceration resources',
    'child arise tennessee',
    'family support finder',
    'school partnership',
    'caregiver resources tennessee',
  ],
  openGraph: {
    title: 'Find Support | Child Arise Tennessee',
    description:
      'Answer a few questions to find Child Arise Tennessee programs, resources, and next steps for children and families impacted by parental incarceration.',
    url: '/about/find-support',
  },
  twitter: {
    title: 'Find Support | Child Arise Tennessee',
    description:
      'Answer a few questions to find programs, resources, and next steps for families impacted by parental incarceration.',
  },
  alternates: {
    canonical: '/about/find-support',
  },
};

export default function FindSupportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

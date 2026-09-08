'use client';

import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { FadeInSection } from '@/components/ui/FadeIn';
import { SafetySection } from '@/components/sections/SafetySection';

const commitments = ['Access', 'Acceptance', 'Advocacy'] as const;

const pillars = [
  {
    title: 'Student Support',
    description:
      'Creating trusted spaces where students can build connection, confidence, healthy coping skills, and a sense of belonging.',
  },
  {
    title: 'Caregiver Connection',
    description:
      'Building relationships with caregivers and helping families stay connected to support, information, and resources.',
  },
  {
    title: 'School Collaboration',
    description:
      'Working alongside school staff to identify needs, strengthen support, and build a more informed community of care around each student.',
  },
  {
    title: 'Family Stabilization & Resource Coordination',
    description:
      'Connecting families with practical resources and community partners that can help address barriers and strengthen stability.',
  },
];

export default function AboutPage() {
  return (
    <article>
      <PageHero
        title="About Child Arise Tennessee"
        subtitle="We partner with schools to support students impacted by parental incarceration—and to strengthen the network around each child."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About' },
        ]}
        image="/images/about.webp"
        imageAlt="Children and families supported by Child Arise Tennessee"
        meta={
          <p className="font-sans text-sm text-ink-soft mb-6">
            Registered 501(c)(3) nonprofit organization · EIN 33-1723186
          </p>
        }
      >
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
          <Link href="/about/find-support" className="btn-primary">
            Find support
          </Link>
          <Link href="/about/staff" className="btn-ghost">
            Meet our staff
          </Link>
          <Link href="/about/resources" className="btn-ghost">
            Family resources
          </Link>
        </div>
      </PageHero>

      <FadeInSection className="editorial-section tone-warm section-divider">
        <div className="section-container">
          <div className="border border-border bg-paper">
            <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border">
              <div className="p-6 md:p-8 lg:p-10">
                <span className="section-label">Our Mission</span>
                <p className="prose-reading-lg">
                  Child Arise partners with schools to support students impacted by parental
                  incarceration through student groups, caregiver connection, school collaboration,
                  and coordinated access to essential resources.
                </p>
              </div>

              <div className="p-6 md:p-8 lg:p-10 bg-paper-deep/40 flex flex-col justify-center">
                <span className="section-label">Our Guiding Commitments</span>
                <p
                  className="font-serif text-xl md:text-2xl text-ink tracking-[0.04em] mb-6"
                  aria-label="Access, Acceptance, Advocacy"
                >
                  {commitments.map((word, index) => (
                    <span key={word}>
                      <span className="uppercase">{word}</span>
                      {index < commitments.length - 1 && (
                        <span className="text-accent/40 mx-2.5" aria-hidden="true">
                          •
                        </span>
                      )}
                    </span>
                  ))}
                </p>
                <p className="prose-reading-lg">
                  Every child deserves access to the relationships, opportunities, and resources they
                  need; acceptance without stigma or judgment; and advocacy that helps ensure their
                  needs and experiences are seen, understood, and represented.
                </p>
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="tone-sage section-divider">
        <div className="section-container py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <span className="section-label">How We Put That Into Practice</span>
            </div>
            <div className="lg:col-span-8">
              <p className="font-serif text-xl md:text-2xl leading-[1.4] text-ink">
                Through trusted relationships, school partnership, caregiver connection, and
                coordinated access to resources, Child Arise works alongside schools, families, and
                community partners to ensure children impacted by parental incarceration are seen,
                supported, and connected to the people and resources they need—strengthening the
                network surrounding each child and creating greater belonging, hope, and opportunity.
              </p>
            </div>
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="editorial-section tone-alt section-divider">
        <div className="section-container">
          <header className="mb-10 md:mb-12 max-w-3xl">
            <span className="section-label">How we work</span>
            <h2>Our Four Pillars</h2>
          </header>

          <div className="border border-border bg-paper">
            <div className="grid grid-cols-1 md:grid-cols-2">
              {pillars.map((pillar, index) => (
                <article
                  key={pillar.title}
                  className={`p-6 md:p-8 lg:p-10 ${index % 2 === 1 ? 'md:border-l border-border' : ''} ${index >= 2 ? 'border-t border-border' : ''}`}
                >
                  <p className="font-sans text-xs font-bold tracking-[0.16em] text-accent uppercase mb-2">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-serif text-lg md:text-xl text-ink mb-2 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="prose-reading text-[0.9375rem]">{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </FadeInSection>

      <SafetySection />

      <FadeInSection className="editorial-section tone-stone section-divider">
        <div className="section-container">
          <div className="border border-border bg-paper p-6 md:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <span className="section-label">Our team</span>
                <h2 className="mb-4">Leadership &amp; board</h2>
                <p className="prose-reading-lg max-w-2xl">
                  Child Arise is led by professionals with lived experience and deep expertise in
                  child advocacy, trauma-informed care, and community justice work.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
                <Link href="/about/staff" className="btn-primary text-center justify-center">
                  Meet our staff
                </Link>
                <Link
                  href="/about/resources"
                  className="btn-ghost text-center justify-center"
                >
                  Family resources
                </Link>
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="tone-accent section-divider">
        <div className="section-container py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="section-label-light">Join us</span>
              <h2 className="text-paper mb-4 max-w-[18ch]">
                Help us support children and families statewide
              </h2>
              <p className="text-white/85 text-base md:text-lg leading-relaxed max-w-xl">
                Whether through volunteering, donating, or partnering with us, there are meaningful ways
                to strengthen families affected by parental incarceration across Tennessee.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link href="/get-involved" className="btn-primary-light text-center justify-center">
                Get involved
              </Link>
              <Link href="/donate" className="btn-ghost-light text-center justify-center">
                Make a donation
              </Link>
              <Link
                href="/contact"
                className="font-sans text-sm font-semibold text-white/70 hover:text-white transition-colors text-center py-2"
              >
                Contact our team →
              </Link>
            </div>
          </div>
        </div>
      </FadeInSection>
    </article>
  );
}

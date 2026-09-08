'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { FadeInSection } from '@/components/ui/FadeIn';
import { SupportFinder } from '@/components/support-finder/SupportFinder';

function FinderFallback() {
  return (
    <div className="border border-border bg-paper p-6 md:p-8 lg:p-10" aria-hidden="true">
      <div className="h-3 w-40 bg-paper-deep mb-6" />
      <div className="h-8 w-3/4 max-w-md bg-paper-deep mb-4" />
      <div className="h-4 w-full max-w-xl bg-paper-deep/70 mb-2" />
      <div className="h-4 w-2/3 max-w-lg bg-paper-deep/50 mb-8" />
      <div className="space-y-3">
        <div className="h-14 bg-paper-deep/40 border border-border" />
        <div className="h-14 bg-paper-deep/40 border border-border" />
        <div className="h-14 bg-paper-deep/40 border border-border" />
      </div>
    </div>
  );
}

export default function FindSupportPage() {
  return (
    <article>
      <PageHero
        title="Find the right support"
        subtitle="Answer a few questions below and we’ll point you toward Child Arise programs, school partnership options, and trusted Tennessee resources for children and families impacted by parental incarceration."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
          { label: 'Find Support' },
        ]}
        image="/images/bethanyimages/IMG_0273.webp"
        imageAlt="Child Arise Tennessee supporting children and families"
      >
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">
            Contact our team
          </Link>
          <Link href="/about/resources" className="btn-ghost">
            Family resources
          </Link>
        </div>
      </PageHero>

      <FadeInSection
        id="support-finder"
        className="editorial-section tone-warm section-divider"
      >
        <div className="section-container max-w-[52rem] lg:max-w-[80rem]">
          <div className="lg:max-w-4xl lg:mx-auto">
            <Suspense fallback={<FinderFallback />}>
              <SupportFinder />
            </Suspense>
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="tone-accent section-divider">
        <div className="section-container py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="section-label-light">Prefer to talk with someone?</span>
              <h2 className="text-paper mb-4 max-w-[22ch]">
                Our team can help you find a starting point
              </h2>
              <p className="text-white/85 text-base md:text-lg leading-relaxed max-w-xl">
                Reach out by form, email, or phone. We help connect children, caregivers, schools,
                and community partners with appropriate support across Tennessee.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link href="/contact" className="btn-primary-light text-center justify-center">
                Contact our team
              </Link>
              <Link href="/about/resources" className="btn-ghost-light text-center justify-center">
                Family resources
              </Link>
              <Link
                href="/services"
                className="font-sans text-sm font-semibold text-white/70 hover:text-white transition-colors text-center py-2"
              >
                Explore our services →
              </Link>
            </div>
          </div>
        </div>
      </FadeInSection>
    </article>
  );
}

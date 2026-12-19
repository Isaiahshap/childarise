'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { SupportFinder } from '@/components/support-finder/SupportFinder';
import '@/components/support-finder/finder.css';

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
      >
        <div className="actions">
          <Link href="/contact" className="btn-primary">
            Contact our team
          </Link>
          <Link href="/about/resources" className="btn-ghost">
            Family resources
          </Link>
        </div>
      </PageHero>

      <section id="support-finder" className="section-divider">
        <Suspense fallback={<div className="finder-loading" aria-hidden="true" />}>
          <SupportFinder />
        </Suspense>
      </section>

      <section className="tone-accent editorial-section">
        <div className="section-container cta-layout">
          <div>
            <span className="section-label">Prefer to talk with someone?</span>
            <h2>Our team can help you find a starting point</h2>
            <p>
              Reach out by form, email, or phone. We help connect children, caregivers, schools,
              and community partners with appropriate support across Tennessee.
            </p>
          </div>
          <div className="actions">
            <Link href="/contact" className="btn-primary">
              Contact our team
            </Link>
            <Link href="/about/resources" className="btn-ghost">
              Family resources
            </Link>
            <Link href="/services" className="text-link">
              Explore our services →
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}

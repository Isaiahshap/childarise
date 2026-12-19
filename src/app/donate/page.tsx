'use client';

import Link from 'next/link';
import { ConnectedList } from '@/components/sections/ConnectedList';
import { PageHero } from '@/components/ui/PageHero';
import { useEffect } from 'react';
import '../giving.css';

const impactAreas = [
  {
    title: 'Mental health support',
    description:
      'Trauma-informed counseling referrals, group therapeutic supports, and emotional care coordination through trusted community partners.',
  },
  {
    title: 'Family connections',
    description:
      'Support for meaningful contact between incarcerated parents and their children — including visitation coordination and communication guidance.',
  },
  {
    title: 'Educational support',
    description:
      'Academic advocacy, tutoring coordination, and college readiness resources for children navigating disrupted educational pathways.',
  },
  {
    title: 'Crisis intervention',
    description:
      'Emergency stabilization and resource navigation when families face acute need.',
  },
] as const;

export default function DonatePage() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://donorbox.org/widget.js';
    script.setAttribute('paypalExpress', 'true');
    script.async = true;
    document.head.appendChild(script);
    return () => {
      const existingScript = document.querySelector('script[src="https://donorbox.org/widget.js"]');
      if (existingScript) document.head.removeChild(existingScript);
    };
  }, []);

  return (
    <article>
      <PageHero
        title="Support our mission"
        subtitle="Every gift helps Tennessee children and caregivers affected by parental incarceration access counseling, mentorship, and community — because no child should carry that weight alone."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Donate' },
        ]}
        image="/images/therapy.webp"
        imageAlt="Counseling and support for children and families"
      >
        <div className="actions">
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              const widget = document.getElementById('donate-widget');
              const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
              widget?.focus({ preventScroll: true });
              widget?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
            }}
          >
            Give today
          </button>
          <Link href="/get-involved" className="btn-ghost">
            Get involved
          </Link>
        </div>
      </PageHero>

      <section
        id="donate-widget"
        tabIndex={-1}
        aria-labelledby="contribution-heading"
        className="tone-light section-divider"
      >
        <div className="section-container giving-form">
          <header>
            <span className="section-label">Donation</span>
            <h2 id="contribution-heading">Make a secure contribution</h2>
            <p className="prose-reading-lg">
              Gifts are processed securely through Donorbox. You will receive an email receipt
              for your tax records.
            </p>
          </header>

          <div className="giving-widget">
            <div>
              <iframe
                src="https://donorbox.org/embed/child-arise-tennessee?default_interval=m"
                name="donorbox"
                seamless
                frameBorder="0"
                scrolling="no"
                height="420px"
                width="100%"
                style={{ border: 'none', display: 'block', maxWidth: '100%' }}
                allow="payment"
                title="Child Arise Tennessee Donation Form"
              />
            </div>
          </div>

          <div className="giving-facts">
            <dl>
              <div>
                <dt>Tax status</dt>
                <dd>501(c)(3) tax-exempt organization</dd>
              </div>
              <div>
                <dt>Federal EIN</dt>
                <dd>33-1723186</dd>
              </div>
              <div>
                <dt>Service area</dt>
                <dd>Nashville and communities across Tennessee</dd>
              </div>
            </dl>
            <p>
              Prefer to give another way?{' '}
              <Link href="/contact" className="text-link">
                Contact us directly
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section-divider">
        <div className="section-container giving-rationale">
          <div>
            <span className="section-label">Your impact</span>
            <h2>More than 140,000 Tennessee children have experienced parental incarceration.</h2>
          </div>
          <p className="prose-reading-lg">
            Your tax-deductible gift helps Child Arise Tennessee connect families to care, belonging,
            and lasting support.
          </p>
        </div>
      </section>

      <ConnectedList
        id="allocation"
        label="Allocation"
        title="Where your gift goes"
        intro="Contributions fund direct program support and community partnerships — not overhead for its own sake. We grow thoughtfully, investing where children and caregivers need it most."
        items={impactAreas}
      />

      <section className="tone-accent editorial-section">
        <div className="section-container cta-layout">
          <div>
            <span className="section-label">Beyond giving</span>
            <h2>There are many ways to stand with these families</h2>
            <p>
              Financial gifts sustain our work — and so do volunteers, advocates, and community
              partners. However you show up, you help children feel seen and supported.
            </p>
          </div>
          <div className="actions">
            <Link href="/get-involved" className="btn-primary">
              Get involved
            </Link>
            <Link href="/contact" className="btn-ghost">
              Contact our team
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}

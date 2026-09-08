'use client';

import Link from 'next/link';
import { trackEvent } from '@/lib/analytics';
import type { RecommendationResult } from '@/data/supportFinder';

interface SupportFinderResultsProps {
  result: RecommendationResult;
  onRestart: () => void;
}

export function SupportFinderResults({
  result,
  onRestart,
}: SupportFinderResultsProps) {
  return (
    <div className="space-y-8 md:space-y-10 animate-fade-in-slow">
      {result.showUrgencyNotice && (
        <div
          className="border border-border bg-paper-deep/40 p-5 md:p-6"
          role="status"
        >
          <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-accent mb-2">
            If this is an emergency
          </p>
          <p className="prose-reading text-[0.9375rem] mb-0">
            Child Arise Tennessee is not an emergency service. If you or someone else is in
            immediate danger, call{' '}
            <a href="tel:911" className="text-accent font-semibold hover:underline">
              911
            </a>
            . For non-emergency support, you can still contact our team during business hours
            or explore the resources below.
          </p>
        </div>
      )}

      {result.showOutOfStateNote && (
        <div className="border border-border bg-paper p-5 md:p-6" role="note">
          <p className="prose-reading text-[0.9375rem] mb-0">
            Child Arise Tennessee primarily serves families, schools, and partners in Tennessee,
            with headquarters in Nashville. If you are outside the state, our resource guide and
            team may still help you think through next steps — and we can point you toward useful
            starting points when possible.
          </p>
        </div>
      )}

      <section
        className="border border-border bg-paper"
        aria-labelledby="primary-recommendation-heading"
      >
        <div className="p-6 md:p-8 lg:p-10 border-b border-border bg-paper-deep/25">
          <span className="section-label">Primary recommendation</span>
          <h2
            id="primary-recommendation-heading"
            className="text-2xl md:text-3xl mb-4 leading-snug max-w-3xl"
          >
            {result.primary.title}
          </h2>
          <p className="prose-reading-lg max-w-3xl mb-0">{result.primary.why}</p>
        </div>

        <div className="p-6 md:p-8 lg:p-10">
          <h3 className="font-serif text-xl text-ink mb-5">Recommended next steps</h3>
          <ol className="space-y-0 border border-border divide-y divide-border">
            {result.primary.nextSteps.map((step, index) => (
              <li key={step.href + step.label}>
                {step.external ? (
                  <a
                    href={step.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex gap-4 p-4 md:p-5 hover:bg-paper-deep/30 transition-colors"
                    onClick={() =>
                      trackEvent('support_finder_result_clicked', {
                        result_type: 'next_step',
                        destination: step.href,
                      })
                    }
                  >
                    <span className="font-sans text-xs font-bold tracking-[0.16em] text-accent uppercase pt-1 shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0">
                      <span className="font-serif text-lg text-ink group-hover:text-accent transition-colors block">
                        {step.label}
                        <span className="inline-block ml-1.5 font-sans text-xs text-ink-soft">↗</span>
                      </span>
                      {step.description ? (
                        <span className="prose-reading text-[0.9375rem] mt-1 block">
                          {step.description}
                        </span>
                      ) : null}
                    </span>
                  </a>
                ) : (
                  <Link
                    href={step.href}
                    className="group flex gap-4 p-4 md:p-5 hover:bg-paper-deep/30 transition-colors"
                    onClick={() =>
                      trackEvent('support_finder_result_clicked', {
                        result_type: 'next_step',
                        destination: step.href,
                      })
                    }
                  >
                    <span className="font-sans text-xs font-bold tracking-[0.16em] text-accent uppercase pt-1 shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0">
                      <span className="font-serif text-lg text-ink group-hover:text-accent transition-colors block">
                        {step.label}
                      </span>
                      {step.description ? (
                        <span className="prose-reading text-[0.9375rem] mt-1 block">
                          {step.description}
                        </span>
                      ) : null}
                    </span>
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {result.secondary.length > 0 && (
        <section aria-labelledby="secondary-resources-heading">
          <header className="mb-5 md:mb-6">
            <span className="section-label">Also relevant</span>
            <h2 id="secondary-resources-heading" className="mb-2">
              Related resources
            </h2>
            <p className="prose-reading max-w-2xl mb-0">
              Additional pages and trusted resources that match more than one of the needs you
              selected.
            </p>
          </header>

          <ul className="border border-border bg-paper divide-y divide-border">
            {result.secondary.map((resource) => (
              <li key={resource.id}>
                {resource.external ? (
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block p-5 md:p-6 hover:bg-paper-deep/30 transition-colors"
                    onClick={() =>
                      trackEvent('support_finder_result_clicked', {
                        result_type: 'resource',
                        destination: resource.id,
                      })
                    }
                  >
                    <span className="font-serif text-lg text-ink group-hover:text-accent transition-colors">
                      {resource.title}
                      <span className="inline-block ml-1.5 font-sans text-xs text-ink-soft">↗</span>
                    </span>
                    <p className="prose-reading text-[0.9375rem] mt-2 mb-0">
                      {resource.description}
                    </p>
                  </a>
                ) : (
                  <Link
                    href={resource.url}
                    className="group block p-5 md:p-6 hover:bg-paper-deep/30 transition-colors"
                    onClick={() =>
                      trackEvent('support_finder_result_clicked', {
                        result_type: 'resource',
                        destination: resource.id,
                      })
                    }
                  >
                    <span className="font-serif text-lg text-ink group-hover:text-accent transition-colors">
                      {resource.title}
                    </span>
                    <p className="prose-reading text-[0.9375rem] mt-2 mb-0">
                      {resource.description}
                    </p>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="border border-border bg-paper overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border">
          <div className="lg:col-span-7 p-6 md:p-8 lg:p-10">
            <span className="section-label">Ready to take the next step?</span>
            <h2 className="text-2xl md:text-3xl mb-4 leading-snug max-w-xl">
              Contact Child Arise Tennessee
            </h2>
            <p className="prose-reading mb-0 max-w-xl">
              Whether you are a caregiver, young person, school partner, or community organization,
              we welcome your message. We help connect children and families impacted by parental
              incarceration with appropriate support — and we will respond within one business day.
            </p>
          </div>
          <div className="lg:col-span-5 p-6 md:p-8 lg:p-10 bg-paper-deep/25 flex flex-col justify-center gap-3">
            <Link
              href="/contact"
              className="btn-primary text-center justify-center"
              onClick={() => trackEvent('support_finder_contact_clicked')}
            >
              Contact our team
            </Link>
            <a
              href="tel:+16154901844"
              className="btn-ghost text-center justify-center"
              onClick={() => trackEvent('support_finder_contact_clicked', { method: 'phone' })}
            >
              Call (615) 490-1844
            </a>
            <button
              type="button"
              onClick={onRestart}
              className="font-sans text-sm font-semibold text-ink-soft hover:text-accent transition-colors text-center py-2"
            >
              Start over
            </button>
          </div>
        </div>
      </section>

      <p className="prose-reading text-sm max-w-3xl mb-0">
        These recommendations are a starting point based on your answers. They do not replace
        emergency, medical, legal, or mental health services, and they do not guarantee eligibility
        for any program.
      </p>
    </div>
  );
}

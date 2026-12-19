'use client';

import Link from 'next/link';
import { trackEvent } from '@/lib/analytics';
import type { RecommendationResult } from '@/data/supportFinder';

interface SupportFinderResultsProps {
  result: RecommendationResult;
  onRestart: () => void;
}

interface RecommendationLinkProps {
  href: string;
  external?: boolean;
  title: string;
  description?: string;
  index?: number;
  resourceId?: string;
}

function RecommendationLink({
  href,
  external,
  title,
  description,
  index,
  resourceId,
}: RecommendationLinkProps) {
  const trackClick = () =>
    trackEvent('support_finder_result_clicked', {
      result_type: resourceId ? 'resource' : 'next_step',
      destination: resourceId ?? href,
    });

  const content = (
    <>
      {index !== undefined && <span className="section-label">{String(index + 1).padStart(2, '0')}</span>}
      <span className="finder-link-content">
        <span>{title}</span>
        {description && <small>{description}</small>}
      </span>
      <span aria-hidden="true">{external ? '↗' : '→'}</span>
    </>
  );

  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" onClick={trackClick}>
          {content}
        </a>
      ) : (
        <Link href={href} onClick={trackClick}>
          {content}
        </Link>
      )}
    </li>
  );
}

export function SupportFinderResults({
  result,
  onRestart,
}: SupportFinderResultsProps) {
  return (
    <div className="finder-results">
      {result.showUrgencyNotice && (
        <div className="finder-notice" role="status">
          <p className="section-label">If this is an emergency</p>
          <p>
            Child Arise Tennessee is not an emergency service. If you or someone else is in
            immediate danger, call{' '}
            <a href="tel:911" className="text-link">911</a>
            . For non-emergency support, you can still contact our team during business hours
            or explore the resources below.
          </p>
        </div>
      )}

      {result.showOutOfStateNote && (
        <div className="finder-notice" role="note">
          <p>
            Child Arise Tennessee primarily serves families, schools, and partners in Tennessee,
            with headquarters in Nashville. If you are outside the state, our resource guide and
            team may still help you think through next steps — and we can point you toward useful
            starting points when possible.
          </p>
        </div>
      )}

      <section className="finder-layout" aria-labelledby="primary-recommendation-heading">
        <header>
          <span className="section-label">Primary recommendation</span>
          <h2 id="primary-recommendation-heading">{result.primary.title}</h2>
          <p className="prose-reading-lg">{result.primary.why}</p>
        </header>
        <div>
          <h3>Recommended next steps</h3>
          <ol className="finder-links">
            {result.primary.nextSteps.map((step, index) => (
              <RecommendationLink
                key={step.href + step.label}
                href={step.href}
                external={step.external}
                title={step.label}
                description={step.description}
                index={index}
              />
            ))}
          </ol>
        </div>
      </section>

      {result.secondary.length > 0 && (
        <section className="finder-layout" aria-labelledby="secondary-resources-heading">
          <header>
            <span className="section-label">Also relevant</span>
            <h2 id="secondary-resources-heading">Related resources</h2>
            <p className="prose-reading">
              Additional pages and trusted resources that match more than one of the needs you
              selected.
            </p>
          </header>
          <ul className="finder-links">
            {result.secondary.map((resource) => (
              <RecommendationLink
                key={resource.id}
                href={resource.url}
                external={resource.external}
                title={resource.title}
                description={resource.description}
                resourceId={resource.id}
              />
            ))}
          </ul>
        </section>
      )}

      <section className="finder-layout">
        <header>
          <span className="section-label">Ready to take the next step?</span>
          <h2>Contact Child Arise Tennessee</h2>
          <p className="prose-reading">
            Whether you are a caregiver, young person, school partner, or community organization,
            we welcome your message. We help connect children and families impacted by parental
            incarceration with appropriate support — and we will respond within one business day.
          </p>
        </header>
        <div className="actions">
          <Link
            href="/contact"
            className="btn-primary"
            onClick={() => trackEvent('support_finder_contact_clicked')}
          >
            Contact our team
          </Link>
          <a
            href="tel:+16154901844"
            className="btn-ghost"
            onClick={() => trackEvent('support_finder_contact_clicked', { method: 'phone' })}
          >
            Call (615) 490-1844
          </a>
          <button type="button" onClick={onRestart} className="text-link">
            Start over
          </button>
        </div>
      </section>

      <p className="finder-disclaimer">
        These recommendations are a starting point based on your answers. They do not replace
        emergency, medical, legal, or mental health services, and they do not guarantee eligibility
        for any program.
      </p>
    </div>
  );
}

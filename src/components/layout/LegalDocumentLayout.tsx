import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import './policies.css';

const defaultRelated = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
  { href: '/accessibility', label: 'Accessibility' },
];

interface LegalDocumentLayoutProps {
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  effectiveDate: string;
  lastUpdated: string;
  children: React.ReactNode;
  currentPath: string;
}

export function LegalDocumentLayout({
  title, subtitle, breadcrumbLabel, effectiveDate, lastUpdated, children, currentPath,
}: LegalDocumentLayoutProps) {
  return (
    <article>
      <PageHero
        title={title}
        subtitle={subtitle}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: breadcrumbLabel }]}
        meta={<p>Child Arise Tennessee · 501(c)(3) nonprofit · EIN 33-1723186</p>}
      />
      <section className="section-divider">
        <div className="section-container policy">
          <aside>
            <p className="section-label">Document dates</p>
            <dl>
              <div><dt>Effective</dt><dd>{effectiveDate}</dd></div>
              <div><dt>Last updated</dt><dd>{lastUpdated}</dd></div>
            </dl>
            <p className="section-label">Related policies</p>
            <ul>
              {defaultRelated.filter(link => link.href !== currentPath).map(link => (
                <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
              ))}
            </ul>
            <p className="section-label">Questions</p>
            <p>Nashville, Tennessee</p>
            <p><a href="mailto:bethany@childarisetn.org">bethany@childarisetn.org</a></p>
            <p><a href="tel:6154901844">(615) 490-1844</a></p>
          </aside>
          <div className="legal-prose">{children}</div>
        </div>
      </section>
      <section className="tone-accent editorial-section">
        <div className="section-container cta-layout">
          <div>
            <span className="section-label">Contact</span>
            <h2>Questions about this document?</h2>
            <p>
              We are happy to clarify any part of our policies. Reach out during business hours,
              Monday through Friday, 9 AM – 5 PM CST.
            </p>
          </div>
          <div className="actions"><Link href="/contact" className="btn-primary">Contact our team</Link></div>
        </div>
      </section>
    </article>
  );
}

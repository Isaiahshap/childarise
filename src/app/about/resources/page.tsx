import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { learningCenterSections, resourceSections } from '@/data/resources';
import './resources.css';

export default function ResourcesPage() {
  return (
    <article>
      <PageHero
        title="Family Resources"
        subtitle="A guide to the broader ecosystem of supports that families impacted by incarceration often need—caregiver assistance, child wellbeing, family connection, reentry, and trauma-informed care."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
          { label: 'Resources' },
        ]}
        image="/images/bethanyimages/IMG_7740.webp"
        imageAlt="Families and children supported through community resources"
      >
        <div className="actions">
          <Link href="/contact" className="btn-primary">
            Contact our team
          </Link>
          <Link href="/about" className="btn-ghost">
            About Child Arise
          </Link>
        </div>
      </PageHero>

      <section className="editorial-section section-divider">
        <div className="section-container resource-intro">
          <div>
            <span className="section-label">How this guide works</span>
            <h2>Help beyond our programs</h2>
            <p className="prose-reading-lg">
              Child Arise Tennessee provides direct services to children and families. This
              page gathers trusted external resources across Tennessee so caregivers, children,
              and parents can find support when our programs are not the right fit—or when
              additional help is needed.
            </p>
            <p className="prose-reading">
              Every link below points to a government agency, nonprofit, or research source
              we trust. They complement our mission without duplicating what we offer.
            </p>
          </div>

          <nav className="resource-index" aria-label="Family Resources">
            {resourceSections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                <span className="resource-name">{section.label}</span>
                <span className="resource-arrow" aria-hidden="true">↓</span>
              </a>
            ))}
          </nav>

          <aside className="resource-audience">
            <div>
              <span className="section-label">Who this is for</span>
              <ul className="resource-list">
                <li>Caregivers and kinship families raising children</li>
                <li>Parents navigating incarceration and reentry</li>
                <li>Advocates, educators, and community partners</li>
              </ul>
            </div>
            <Link href="/services" className="btn-ghost">
              Explore our direct services
            </Link>
          </aside>
        </div>
      </section>

      {resourceSections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="section-container resource-spread editorial-section"
          aria-labelledby={`${section.id}-title`}
          tabIndex={-1}
        >
          <header>
            <h2 id={`${section.id}-title`}>{section.label}</h2>
            <p className="prose-reading">{section.intro}</p>
          </header>

          <div className="resource-entries">
            <ul>
              {section.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" title="Opens in a new tab">
                    <h3><span className="resource-name">{link.title}</span></h3>
                    <span className="resource-arrow" aria-hidden="true">↗</span>
                    <p className="prose-reading">{link.description}</p>
                  </a>
                </li>
              ))}
            </ul>
            {section.topics && (
              <div className="resource-topics">
                <span className="section-label">Related topics</span>
                <ul className="resource-list">
                  {section.topics.map((topic) => <li key={topic}>{topic}</li>)}
                </ul>
              </div>
            )}
          </div>
        </section>
      ))}

      <section className="editorial-section tone-light section-divider">
        <div className="section-container">
          <header className="learning-intro">
            <div>
              <span className="section-label">Learning center</span>
              <h2>Guides by audience</h2>
            </div>
            <p className="prose-reading-lg">
              Whether you are a caregiver, a parent, or supporting a child directly, these topic
              areas can help you navigate questions that come up at every stage—from disclosure
              and visits to reunification and resilience.
            </p>
          </header>

          <div className="learning-topics">
            {learningCenterSections.map((group) => (
              <article key={group.title}>
                <h3>{group.title}</h3>
                <ul className="resource-list">
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>

          <p className="prose-reading">
            Have a resource to suggest, or need help finding support?{' '}
            <Link href="/contact" className="resource-contact">Contact our team</Link>
            —we are happy to point you in the right direction.
          </p>
        </div>
      </section>
    </article>
  );
}

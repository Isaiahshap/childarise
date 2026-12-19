import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { SafetySection } from '@/components/sections/SafetySection';
import { ConnectedList } from '@/components/sections/ConnectedList';
import './about.css';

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
] as const;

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
          <p className="about-registration">
            Registered 501(c)(3) nonprofit organization · EIN 33-1723186
          </p>
        }
      >
        <div className="actions">
          <Link href="/about/find-support" className="btn-primary">
            Find support
          </Link>
          <Link href="/about/staff" className="btn-ghost">
            Meet our staff
          </Link>
          <Link href="/about/resources" className="text-link">
            Family resources
          </Link>
        </div>
      </PageHero>

      <section className="editorial-section tone-light section-divider">
        <div className="section-container about-mission">
          <h2>Our Mission</h2>
          <p>
            Child Arise partners with schools to support students impacted by parental
            incarceration through student groups, caregiver connection, school collaboration,
            and coordinated access to essential resources.
          </p>
        </div>
      </section>

      <section className="editorial-section section-divider">
        <div className="section-container">
          <header>
            <span className="section-label">Our Guiding Commitments</span>
            <h2 className="about-commitments">
              <span>Access</span> <span aria-hidden="true">•</span>{' '}
              <span>Acceptance</span> <span aria-hidden="true">•</span>{' '}
              <span>Advocacy</span>
            </h2>
          </header>
          <div className="about-practice">
            <p>
              Every child deserves access to the relationships, opportunities, and resources they
              need; acceptance without stigma or judgment; and advocacy that helps ensure their
              needs and experiences are seen, understood, and represented.
            </p>
            <div>
              <h3 className="section-label">How We Put That Into Practice</h3>
              <p className="prose-reading">
                Through trusted relationships, school partnership, caregiver connection, and
                coordinated access to resources, Child Arise works alongside schools, families, and
                community partners to ensure children impacted by parental incarceration are seen,
                supported, and connected to the people and resources they need—strengthening the
                network surrounding each child and creating greater belonging, hope, and opportunity.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ConnectedList id="pillars" label="How we work" title="Our Four Pillars" items={pillars} />

      <SafetySection />

      <section className="editorial-section section-divider">
        <div className="section-container cta-layout">
          <div>
            <span className="section-label">Our team</span>
            <h2>Leadership &amp; board</h2>
            <p className="prose-reading-lg">
              Child Arise is led by professionals with lived experience and deep expertise in
              child advocacy, trauma-informed care, and community justice work.
            </p>
          </div>
          <div className="actions">
            <Link href="/about/staff" className="btn-primary">
              Meet our staff
            </Link>
            <Link href="/about/resources" className="btn-ghost">
              Family resources
            </Link>
          </div>
        </div>
      </section>

      <section className="tone-accent editorial-section">
        <div className="section-container cta-layout">
          <div>
            <span className="section-label">Join us</span>
            <h2>Help us support children and families statewide</h2>
            <p>
              Whether through volunteering, donating, or partnering with us, there are meaningful ways
              to strengthen families affected by parental incarceration across Tennessee.
            </p>
          </div>
          <div className="actions">
            <Link href="/get-involved" className="btn-primary">
              Get involved
            </Link>
            <Link href="/donate" className="btn-ghost">
              Make a donation
            </Link>
            <Link href="/contact" className="text-link">
              Contact our team →
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}

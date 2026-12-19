import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { StaffPhotoGrid } from '@/components/about/StaffPhotoGrid';
import { LeadershipTeam } from '@/components/about/LeadershipTeam';
import './staff.css';

export default function StaffPage() {
  return (
    <article>
      <PageHero
        title="Our Staff & Board"
        subtitle="Dedicated professionals with lived experience and expertise in child advocacy, trauma-informed care, and community justice."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
          { label: 'Our Staff' },
        ]}
        media={<StaffPhotoGrid />}
      >
        <div className="actions">
          <Link href="/about" className="btn-primary">
            About Child Arise
          </Link>
          <Link href="/about/resources" className="btn-ghost">
            Family resources
          </Link>
        </div>
      </PageHero>

      <section className="editorial-section section-divider">
        <div className="section-container">
          <header className="staff-opening">
            <div>
              <span className="section-label">Leadership</span>
              <h2>Our Leadership Team</h2>
            </div>
            <p className="prose-reading-lg">
              Child Arise Tennessee is guided by a board and staff committed to acceptance,
              access, and advocacy for children with an incarcerated parent.
            </p>
          </header>

          <LeadershipTeam />
        </div>
      </section>

      <section className="tone-accent editorial-section">
        <div className="section-container cta-layout">
          <div>
            <span className="section-label">Learn more</span>
            <h2>About Child Arise</h2>
            <p>
              Read about our mission, guiding commitments, and the four pillars that
              shape our work across Tennessee.
            </p>
          </div>
          <div className="actions">
            <Link href="/about" className="btn-primary">
              About Child Arise
            </Link>
            <Link href="/about/resources" className="btn-ghost">
              Family resources
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}

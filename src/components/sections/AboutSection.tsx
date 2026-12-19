import Image from 'next/image';
import Link from 'next/link';

export function AboutSection() {
  return (
    <section className="mission editorial-section" aria-labelledby="mission-heading">
      <div className="section-container mission-body">
        <div className="mission-text">
          <span className="section-label">Our Mission</span>
          <h2 id="mission-heading">Access. Acceptance. Advocacy.</h2>
          <p>
            Child Arise partners with schools to support students impacted by parental incarceration through student groups, caregiver connection, school collaboration, and coordinated access to essential resources.
          </p>
          <p className="prose-reading">
            Every child deserves access to the relationships, opportunities, and resources they need; acceptance without stigma or judgment; and advocacy that helps ensure their needs and experiences are seen, understood, and represented.
          </p>
          <Link href="/about#pillars" className="btn-ghost">Our mission and four pillars</Link>
        </div>
        <figure>
          <div className="feature-photo">
            <Image src="/images/heronew.webp" alt="Mentorship and community support in action"
              fill sizes="(max-width: 850px) 90vw, 43vw" />
          </div>
          <figcaption>Community programs connecting children with mentorship, support, and belonging.</figcaption>
        </figure>
      </div>
    </section>
  );
}

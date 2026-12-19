'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const programs = [
  {
    number: '01',
    title: 'Emotional & Mental Health Support',
    description:
      'We connect children and families to trusted mental health resources through schools and community partners — including counseling referrals, group therapeutic supports, school collaboration, and crisis coordination.',
    image: '/images/bethanyimages/IMG_0273.webp',
  },
  {
    number: '02',
    image: '/images/pexels-li-abasov-1056408160-20467027.webp',
    title: 'Mentorship & Life Skills',
    description:
      'Consistent relationships and positive role models through mentorship, resilience workshops, and youth leadership development.',
  },
  {
    number: '03',
    image: '/images/bethanyimages/IMG_3643.webp',
    title: 'Academic & College Support',
    description:
      'Advocacy and coordination helping families navigate educational systems and access resources for long-term success.',
  },
  {
    number: '04',
    image: '/images/therapy.webp',
    title: 'Family Connection Services',
    description:
      'Strategies to help families stay connected — visitation support, transportation, and communication guidance.',
  },
];

export function ServicesOverview() {
  const [active, setActive] = useState(0);

  return (
    <section className="editorial-section programs" aria-labelledby="programs-heading">
      <div className="section-container">
        <header className="spread-title">
          <div>
            <span className="section-label">Programs</span>
            <h2 id="programs-heading">Comprehensive support for children and families</h2>
          </div>
          <p className="prose-reading-lg">
            Six core service areas — from emotional health to family connection — delivered through trauma-informed care and community partnership across Tennessee.
          </p>
        </header>
        <div className="program-list">
          <div className="program-print">
            <div className="program-sticky">
              <div className="feature-photo">
                {programs.map(({ image, title }, index) => (
                  <Image key={image} src={image} alt={title} fill sizes="(max-width: 850px) 90vw, 43vw"
                    aria-hidden={active !== index} data-active={active === index} />
                ))}
              </div>
            </div>
          </div>
          <div>
            {programs.map((program, index) => (
              <article key={program.number} onPointerMove={event => {
                if (index !== active && event.pointerType === 'mouse') {
                  setActive(index);
                }
              }}>
                <span>{program.number}</span>
                <div>
                  <h3><Link onFocus={() => setActive(index)} href={`/services#service-${program.number}`}>
                    {program.title}<ArrowRight aria-hidden strokeWidth={1.5} />
                  </Link></h3>
                  <p>{program.description}</p>
                </div>
              </article>
            ))}
            <div className="program-more">
              <p>Plus caregiver support and enrichment programs.</p>
              <Link className="btn-primary" href="/services">Explore all programs</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

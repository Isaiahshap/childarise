import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import '../giving.css';

const involvementAreas = [
  {
    number: '01',
    title: 'Educate yourself',
    description:
      "Understanding Tennessee's incarceration system and its impact on children is the foundation for meaningful advocacy. Informed supporters help reduce stigma and push for policies that keep families connected.",
    items: [
      'Review Tennessee Department of Correction statistics and policies',
      'Read research on children affected by parental incarceration',
      'Learn trauma-informed approaches to supporting children',
    ],
  },
  {
    number: '02',
    title: 'Support your community',
    description:
      'Families affected by incarceration live in every neighborhood. Practical, steady help — groceries, rides, mentorship, a listening ear — often matters as much as formal programs.',
    items: [
      'Offer practical assistance to caregivers and families in need',
      'Connect families with local resources and support services',
      'Advocate for policy changes that support children and families',
    ],
  },
  {
    number: '03',
    title: 'Partner with Child Arise',
    description:
      'Join our mission to provide counseling, mentorship, and community connection for Tennessee children and caregivers impacted by parental incarceration.',
    items: [
      'Make a financial contribution to fund our programs',
      'Volunteer your time and professional skills',
      'Partner with us as a school, church, or community organization',
    ],
  },
];

const actions = [
  {
    label: 'Give',
    title: 'Fund programs that last',
    description:
      'Tax-deductible gifts support counseling referrals, mentorship, family connection, and school partnerships across Nashville and Tennessee.',
    href: '/donate',
    cta: 'Make a donation',
    primary: true,
  },
  {
    label: 'Volunteer',
    title: 'Share your time and skills',
    description:
      'From event support to professional expertise, volunteers strengthen our capacity to serve children and caregivers.',
    href: '/contact',
    cta: 'Ask about volunteering',
    primary: false,
  },
  {
    label: 'Partner',
    title: 'Collaborate with us',
    description:
      'Schools, faith communities, and nonprofits can help us reach families who need acceptance, access, and advocacy.',
    href: '/contact',
    cta: 'Start a conversation',
    primary: false,
  },
];

export default function GetInvolvedPage() {
  return (
    <article>
      <PageHero
        title="Get involved"
        subtitle="Children affected by parental incarceration deserve neighbors, advocates, and partners who show up. However you contribute — learning, giving, volunteering, or organizing — you strengthen families across Tennessee."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Get Involved' },
        ]}
        meta={
          <p>
            501(c)(3) nonprofit · Serving Nashville and communities statewide
          </p>
        }
        image="/images/bethanyimages/IMG_1094.webp"
        imageAlt="Community members getting involved with Child Arise Tennessee"
      >
        <div className="actions">
          <Link href="/donate" className="btn-primary">
            Support our mission
          </Link>
          <Link href="/contact" className="btn-ghost">
            Contact our team
          </Link>
        </div>
      </PageHero>

      <section className="tone-light section-divider">
        <div className="section-container giving-rationale">
          <div>
            <span className="section-label">Why it matters</span>
            <p className="giving-figure">
              <strong>140,000+</strong> children in Tennessee
            </p>
          </div>
          <p className="giving-statement">
            Community involvement turns awareness into belonging — and belonging into healing.
            You do not need to be an expert to make a meaningful difference.
          </p>
        </div>
      </section>

      <section className="editorial-section section-divider" aria-labelledby="ways-to-help-heading">
        <div className="section-container giving-pathways">
          <header>
            <div>
              <span className="section-label">Three pathways</span>
              <h2 id="ways-to-help-heading">Find the role that fits you</h2>
            </div>
            <p className="prose-reading-lg">
              Start with one pathway below — learn, serve locally, or partner directly with
              Child Arise Tennessee.
            </p>
          </header>

          {involvementAreas.map((area) => (
            <article key={area.number}>
              <div className="giving-entry">
                <span className="giving-index">{area.number}</span>
                <div>
                  <h3>{area.title}</h3>
                  <p className="prose-reading">{area.description}</p>
                </div>
              </div>
              <ul>
                {area.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="tone-light section-divider">
        <div className="section-container giving-directory">
          <header>
            <span className="section-label">Take action</span>
            <h2>Ready to move from intention to impact?</h2>
            <p className="prose-reading-lg">
              Choose one step today. Our team can help you find the right fit — whether you
              are giving, volunteering, or exploring a partnership.
            </p>
          </header>
          <div className="giving-entries">
            {actions.map((action) => (
              <article key={action.label}>
                <span className="section-label">{action.label}</span>
                <h3>{action.title}</h3>
                <p className="prose-reading">{action.description}</p>
                <Link href={action.href} className={action.primary ? 'btn-primary' : 'btn-ghost'}>
                  {action.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tone-accent editorial-section">
        <div className="section-container cta-layout">
          <div>
            <span className="section-label">Join us</span>
            <h2>Every child deserves to feel seen and supported</h2>
            <p>
              Child Arise Tennessee connects children and caregivers to counseling, mentorship,
              and lasting community. However you show up, you help families across Tennessee
              build resilience and hope.
            </p>
          </div>
          <div className="actions">
            <Link href="/donate" className="btn-primary">
              Donate today
            </Link>
            <Link href="/contact" className="btn-ghost">
              Get in touch
            </Link>
            <Link href="/services" className="text-link">
              Explore our programs →
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}

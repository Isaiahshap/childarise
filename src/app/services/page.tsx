import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import "./services.css";

const services = [
  {
    title: "Emotional & Mental Health Support",
    description:
      "Child Arise Tennessee is building a trauma-informed approach to emotional and mental health support for children impacted by parental incarceration. Rather than providing clinical services directly, we work to identify needs, reduce barriers, and connect children and families to appropriate, trusted mental health resources through schools and community partners.",
    features: [
      "Connection to individual counseling through partner providers",
      "Referral to group-based therapeutic supports",
      "Collaboration with school-based mental health teams",
      "Crisis support coordination through established community resources",
    ],
    image: "/images/bethanyimages/IMG_0273.webp",
    imageAspect: "1",
  },
  {
    title: "Mentorship & Life Skills",
    description:
      "We develop mentorship and life-skills programming centered on consistent relationships, positive role models, and personal growth. These offerings are designed to be implemented in partnership with schools and community organizations as funding and infrastructure allow.",
    features: [
      "Group-based shared experience opportunities",
      "Mentorship programming (in development)",
      "Life skills and resilience workshops",
      "Youth leadership development opportunities",
    ],
    image: "/images/pexels-li-abasov-1056408160-20467027.webp",
  },
  {
    title: "Academic & College Support",
    description:
      "We support children's academic success by helping families and schools identify gaps, navigate systems, and access existing educational resources. Our role focuses on advocacy, coordination, and partnership rather than direct instruction.",
    features: [
      "Academic support coordination and referrals",
      "College and career readiness guidance (in partnership)",
      "Educational advocacy in collaboration with schools",
      "Scholarship and resource navigation assistance",
    ],
    image: "/images/bethanyimages/IMG_3643.webp",
    imageAspect: "1",
  },
  {
    title: "Family Connection Services",
    description:
      "Maintaining healthy family connections is critical for children impacted by incarceration. We explore and develop supportive strategies — in partnership with existing service providers — that help families stay connected and supported.",
    features: [
      "Support for virtual visitation access (through partners)",
      "Transportation coordination and resource referrals",
      "Family bonding and engagement opportunities",
      "Communication support and guidance",
    ],
    image: "/images/therapy.webp",
  },
  {
    title: "Caregiver & Household Support",
    description:
      "Caregivers are essential to a child's stability and success. Our model prioritizes caregiver support through connection, information sharing, and access to trusted community resources.",
    features: [
      "Caregiver support gatherings (as available)",
      "Resource navigation and referrals",
      "Community connection and partnership building",
      "Family-strengthening education and opportunities",
    ],
    image: "/images/bethanyimages/IMG_1078.webp",
    imageAspect: "4 / 5",
  },
  {
    title: "Enrichment & Recreation",
    description:
      "We help children experience joy, creativity, and belonging. Enrichment opportunities complement academic and emotional support and are offered through partnerships and special initiatives as capacity allows.",
    features: [
      "Seasonal enrichment opportunities",
      "Creative and expressive activities (partner-led)",
      "Outdoor and recreational experiences",
      "Youth leadership and engagement opportunities",
    ],
    image: "/images/bethanyimages/IMG_1094.webp",
  },
];

export default function ServicesPage() {
  return (
    <article>
      <PageHero
        title="Our services"
        subtitle="Comprehensive, trauma-informed support for children and families — delivered with compassion, expertise, and a commitment to lasting impact."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      >
        <div className="actions">
          <Link href="/contact" className="btn-primary">
            Request support
          </Link>
          <Link href="/get-involved" className="btn-ghost">
            Get involved
          </Link>
        </div>
      </PageHero>

      {services.map((service, index) => {
        const number = String(index + 1).padStart(2, "0");
        const id = `service-${number}`;
        return (
          <section
            key={service.title}
            id={id}
            className="section-container service-layout"
            aria-labelledby={`${id}-title`}
          >
            <header>
              <span className="section-label">{number}</span>
              <h2 id={`${id}-title`}>{service.title}</h2>
            </header>
            <div className="service-photo" style={{ aspectRatio: service.imageAspect }}>
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 850px) 90vw, (max-width: 1480px) 44vw, 635px"
              />
            </div>
            <div className="service-details">
              <p className="prose-reading">{service.description}</p>
              <ul>
                {service.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <section className="tone-accent editorial-section">
        <div className="section-container cta-layout">
          <div>
            <span className="section-label">Next steps</span>
            <h2>Growing with care, accountability, and community</h2>
            <p>
              Child Arise Tennessee expands programs as partnerships, funding, and infrastructure
              allow — always with the goal of meaningful, sustainable support. If your family,
              school, or organization needs help, we want to hear from you.
            </p>
          </div>
          <div className="actions">
            <Link href="/contact" className="btn-primary">
              Request support
            </Link>
            <Link href="/get-involved" className="btn-ghost">
              Get involved
            </Link>
            <Link href="/donate" className="text-link">
              Support our programs →
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}

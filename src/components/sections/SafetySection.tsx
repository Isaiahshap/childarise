import "./stories.css";
import Image from 'next/image';

const safeguards = [
  {
    title: 'Background screening',
    description:
      'Comprehensive criminal background checks for every staff member and volunteer before they work with children or families.',
  },
  {
    title: 'Reference & identity verification',
    description:
      'Professional references and identity confirmation — so the people in our programs are who they say they are.',
  },
  {
    title: 'Mandatory safety training',
    description:
      'Child protection, trauma-informed care, and program-specific safety protocols required before anyone serves.',
  },
  {
    title: 'Ongoing oversight',
    description:
      'Supervision, clear conduct standards, and reporting procedures that keep safety active — not a one-time checkbox.',
  },
];

export function SafetySection() {
  return (
    <section className="safety tone-light section-divider editorial-section" aria-labelledby="safety-heading">
      <div className="section-container">
        <div className="safety-story">
          <header>
            <span className="section-label">Your child&apos;s safety</span>
            <h2 id="safety-heading">Every person who serves with us is vetted</h2>
            <p>Families place their trust in us during vulnerable seasons. We honor that with rigorous
              screening, training, and safeguards — for every staff member and every volunteer.</p>
            <p>No exceptions. No shortcuts. Safety is the foundation of everything we do.</p>
          </header>
          <div className="feature-photo">
            <Image src="/images/bethanyimages/IMG_1416.webp"
              alt="Child Arise staff and volunteers in a supervised community setting"
              fill sizes="(max-width: 850px) 90vw, 42vw" />
          </div>
        </div>
        <div className="four-column">
          {safeguards.map((item, index) => (
            <article key={item.title}>
              <span className="section-label">{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

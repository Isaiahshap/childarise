
const featuredStat = {
  number: '144,000',
  unit: 'children in Tennessee',
  description:
    'Approximately 10% of minors in Tennessee have at least one parent incarcerated. Child Arise Tennessee was founded to address the collateral consequences these children face — shame, grief, instability, and educational disruption.',
  source: {
    text: 'Annie E. Casey Foundation',
    url: 'https://www.aecf.org/resources/a-shared-sentence',
  },
};

const supportingStats = [
  {
    number: '#3',
    label: 'National ranking for justice-impacted youth',
    description: 'Tennessee tied for third in the nation.',
    source: { text: "Governor's Early Literacy Foundation", url: 'https://governorsfoundation.org/' },
  },
  {
    number: '7%',
    label: 'Of American children',
    description: 'Experience parental incarceration during childhood.',
    source: { text: 'Center on Juvenile and Criminal Justice', url: 'https://www.cjcj.org/' },
  },
  {
    number: '<31%',
    label: 'Receive family visits',
    description: 'Less than one-third of people in state prisons receive visits from family or friends.',
    source: { text: 'Prison Policy Initiative', url: 'https://www.prisonpolicy.org/reports/prisonvisits.html' },
  },
  {
    number: '63%',
    label: 'Held far from home',
    description: 'Of state prisoners are more than 100 miles from their communities.',
    source: { text: 'Prison Policy Initiative', url: 'https://www.prisonpolicy.org/reports/prisonvisits.html' },
  },
];

function StatSource({ text, url }: { text: string; url: string }) {
  return <a className="study-link" href={url} target="_blank" rel="noopener noreferrer">{text}</a>;
}

export function ImpactSection() {
  return (
    <section className="editorial-section research" aria-labelledby="impact-heading">
      <div className="section-container">
        <header className="spread-title">
          <div>
            <span className="section-label">Research & Context</span>
            <h2 id="impact-heading">The need in our community</h2>
          </div>
          <p className="prose-reading-lg">
            Understanding the scope of parental incarceration helps us serve children and families more effectively across Tennessee and the nation.
          </p>
        </header>
        <div className="lead-figure">
          <p><mark>{featuredStat.number}</mark> {featuredStat.unit}</p>
          <div>
            <p>{featuredStat.description}</p>
            <p>Source: <StatSource {...featuredStat.source} /></p>
          </div>
        </div>
        <div className="four-column">
          {supportingStats.map(stat => (
            <div key={stat.label}>
              <p className="stat">{stat.number}</p>
              <h3>{stat.label}</h3>
              <p>{stat.description}</p>
              <StatSource {...stat.source} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

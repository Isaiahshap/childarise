import './connections.css';

// A loose interpretation of the Cumberland's bend north of downtown Nashville.
function RiverBend() {
  return (
    <span className="river-bend" aria-hidden="true">
      <svg viewBox="0 0 1000 360" preserveAspectRatio="none" fill="none" focusable="false">
        <path d="M0 336H474C684 336 608 20 771 20C905 20 800 222 1004 178" />
        <path d="M0 342H479C704 342 637 39 771 39C882 39 791 239 1004 197" />
        <path d="M0 348H484C724 348 665 58 771 58C859 58 782 256 1004 216" />
        <path d="M0 354H489C744 354 693 77 771 77C836 77 773 273 1004 235" />
      </svg>
    </span>
  );
}

export function QuoteSection() {
  return (
    <section className="perspective tone-accent editorial-section" aria-labelledby="perspective-title">
      <div className="section-container">
        <h2 id="perspective-title" className="section-label">Perspective</h2>
        <blockquote>
          <p>
            <span>&ldquo;We need to stop just pulling people out of the river.</span>{' '}
            <span>We need to <span className="upstream">go upstream</span> and find out why they&apos;re falling in.&rdquo;</span>
          </p>
          <footer>— Desmond Tutu <RiverBend /></footer>
        </blockquote>
      </div>
    </section>
  );
}

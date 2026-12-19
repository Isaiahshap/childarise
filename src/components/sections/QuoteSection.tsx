import { Connections } from './Connections';

export function QuoteSection() {
  return (
    <section className="perspective tone-accent editorial-section">
      <div className="section-container">
        <span className="section-label">Perspective</span>
        <blockquote>
          <p>&ldquo;We need to stop just pulling people out of the river. We need to go upstream and find out why they&apos;re falling in.&rdquo;</p>
          <footer>— Desmond Tutu</footer>
        </blockquote>
      </div>
      <Connections />
    </section>
  );
}

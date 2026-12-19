import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Connections } from './Connections';
import './cover.css';

export function HeroSection() {
  return (
    <section className="tone-accent landing" aria-labelledby="cover-title">
      <div className="cover">
        {/* Serve the full-resolution WebP of hro.png without waiting for a server-side resize. */}
        <Image src="/images/hro.webp" alt="Children and families in Tennessee" fill preload unoptimized />
        <div className="section-container">
          <h1 id="cover-title">Supporting children. <br />Strengthening families.</h1>
          <a className="cover-down" href="#introduction" aria-label="Read about Child Arise Tennessee">
            <ArrowDown aria-hidden strokeWidth={2} />
          </a>
        </div>
        <Connections />
      </div>
      <div className="section-container introduction" id="introduction">
        <p className="cover-deck">
          Counseling, mentorship, and community connection for children and caregivers impacted by parental incarceration across Nashville and Tennessee.
        </p>
        <div className="intro-links">
          <Link href="/donate">Support our mission <ArrowRight aria-hidden /></Link>
          <Link href="/about">About our organization <ArrowRight aria-hidden /></Link>
        </div>
        <p className="cover-status"><strong>Child Arise Tennessee</strong> <span>501(c)(3) nonprofit · EIN 33-1723186</span></p>
      </div>
    </section>
  );
}

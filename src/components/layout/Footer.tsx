import "./footer.css";
import Link from 'next/link';
import Image from 'next/image';
import { Connections } from '@/components/sections/Connections';

const exploreLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Child Arise', href: '/about' },
  { name: 'Our Staff', href: '/about/staff' },
  { name: 'Resources', href: '/about/resources' },
  { name: 'Find Support', href: '/about/find-support' },
  { name: 'Our Services', href: '/services' },
  { name: 'Get Involved', href: '/get-involved' },
  { name: 'Contact', href: '/contact' },
  { name: 'Donate', href: '/donate' },
];

const resourceLinks = [
  { name: 'Terms of Service', href: '/terms' },
  { name: 'Privacy Policy', href: '/privacy' },
  { name: 'Accessibility', href: '/accessibility' },
];

export function Footer() {
  return (
    <footer className="site-footer tone-accent section-divider">
      <div className="section-container">
        <div className="footer-appeal">
          <div>
            <p>Supporting children and families affected by parental incarceration through counseling, mentorship, and community connection.</p>
            <p>Serving families across Tennessee · Nashville headquarters · 501(c)(3) · EIN 33-1723186</p>
          </div>
          <div>
            <h2 className="section-label">Support Our Work</h2>
            <p>Tax-deductible contributions fund counseling, mentorship, and community programs for children and caregivers statewide.</p>
            <div className="footer-give">
              <Connections />
              <Link href="/donate" className="btn-primary">Make a donation</Link>
            </div>
          </div>
        </div>
        <div className="footer-directory">
          <div className="footer-id">
            <Image src="/images/logo.png" alt="Child Arise Tennessee" width={105} height={105} />
            <div>
              <p>Child Arise Tennessee</p>
              <p>Nashville, Tennessee</p>
            </div>
          </div>
          <div>
            <h2 className="section-label">Contact</h2>
            <address>
              <p><a href="mailto:bethany@childarisetn.org">bethany@childarisetn.org</a></p>
              <p><a href="tel:6154901844">(615) 490-1844</a></p>
              <p>Mon – Fri, 9 AM – 5 PM CST</p>
            </address>
          </div>
          <div>
            <h2 className="section-label">Explore</h2>
            <ul>
              {exploreLinks.map(link => (
                <li key={link.href}><Link href={link.href}>{link.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="section-label">Resources</h2>
            <ul>
              {resourceLinks.map(link => (
                <li key={link.href}><Link href={link.href}>{link.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="colophon">
          <p>© {new Date().getFullYear()} Child Arise Tennessee. All rights reserved.</p>
          <a href="https://www.causehouse.co" target="_blank" rel="noopener noreferrer">Website by CauseHouse</a>
        </div>
      </div>
    </footer>
  );
}

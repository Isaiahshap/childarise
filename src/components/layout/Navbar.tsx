'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { AnnouncementBar } from './AnnouncementBar';
import './navigation.css';

const aboutLinks = [
  { name: 'About Child Arise', href: '/about' },
  { name: 'Our Staff', href: '/about/staff' },
  { name: 'Resources', href: '/about/resources' },
];

const navItems = [
  { name: 'Services', href: '/services' },
  { name: 'Get Involved', href: '/get-involved' },
  { name: 'Contact', href: '/contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [about, setAbout] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const disclosure = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const close = () => { setOpen(false); setAbout(false); };

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 980px)');
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, []);

  useEffect(() => {
    if (!open && !about) return;
    const dismiss = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) close();
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (about) {
          setAbout(false);
          disclosure.current?.focus();
        } else {
          close();
          toggle.current?.focus();
        }
      }
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [open, about]);

  return (
    <header className="site-bar tone-accent" ref={header} data-open={open}
      data-home={pathname === '/'} data-overlay={pathname === '/' && !open && !scrolled}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}>
      <div className="section-container bar-inner">
        <Link href="/" className="wordmark" onClick={close}>
          <Image src="/images/logo.png" alt="" width={70} height={70} priority />
          <span>Child Arise <small>Tennessee</small></span>
        </Link>
        <button className="menu-toggle" aria-controls="site-nav" aria-expanded={open}
          ref={toggle} onClick={() => { setOpen(!open); setAbout(false); }}>
          <span>{open ? 'Close' : 'Menu'}</span>
          {open ? <X aria-hidden size={23} /> : <Menu aria-hidden size={23} />}
        </button>

        <nav id="site-nav" aria-label="Main">
          <div className="nav-about" onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) setAbout(false);
          }}>
            <button className="nav-item" ref={disclosure} aria-controls="about-links"
              aria-expanded={about} data-active={pathname.startsWith('/about') && pathname !== '/about/find-support'}
              onClick={() => setAbout(!about)}>
              About <ChevronDown aria-hidden size={16} strokeWidth={1.7} />
            </button>
            <div className="directory" id="about-links" hidden={!about}>
              <div className="section-container">
                <div className="directory-title">
                  <span>Nashville, Tennessee</span>
                </div>
                <div className="directory-links">
                  {aboutLinks.map(({ name, href }) => (
                    <Link key={href} href={href} onClick={close} aria-current={pathname === href ? 'page' : undefined}>
                      <span>{name}</span><ArrowRight size={18} aria-hidden />
                    </Link>
                  ))}
                </div>
                <AnnouncementBar />
              </div>
            </div>
          </div>
          {navItems.map(({ name, href }) => (
            <Link className="nav-item" key={href} href={href} onClick={close}
              aria-current={pathname === href ? 'page' : undefined}>{name}</Link>
          ))}
          <Link href="/about/find-support" className="nav-item nav-support" aria-current={pathname === '/about/find-support' ? 'page' : undefined} onClick={close}>
            Find Support
          </Link>
        </nav>
        <Link className="btn-primary bar-donate" href="/donate" onClick={close}>
          Donate
        </Link>
      </div>
    </header>
  );
}

'use client';

import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { useState } from 'react';
import Script from 'next/script';
import './contact.css';

// Type declaration for Google reCAPTCHA
declare global {
  interface Window {
    grecaptcha: {
      ready: (callback: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    website: '' // Honeypot field
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  // Load reCAPTCHA token (only if configured)
  const getRecaptchaToken = async (): Promise<string | null> => {
    // Skip if no site key is configured
    if (!process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY) {
      return null;
    }

    if (!recaptchaLoaded || typeof window === 'undefined' || !window.grecaptcha) {
      return null;
    }

    try {
      const token = await window.grecaptcha.execute(
        process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
        { action: 'contact_form' }
      );
      return token;
    } catch (error) {
      console.error('reCAPTCHA error:', error);
      return null;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    // Honeypot check - if filled, it's a bot
    if (formData.website) {
      console.log('Bot detected via honeypot');
      setIsSubmitting(false);
      return;
    }

    try {
      // Get reCAPTCHA token (optional - only if configured)
      const recaptchaToken = await getRecaptchaToken();

      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          recaptchaToken
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to send email');
      }

      const result = await response.json();
      console.log('Email sent successfully:', result);

      // Show success message
      setIsSuccess(true);

      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        website: ''
      });

      // Hide success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      console.error('Error sending email:', err);
      setError(err instanceof Error ? err.message : 'Sorry, there was an error sending your message. Please try again or contact us directly at bethany@childarisetn.org');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      title: 'Email',
      details: 'bethany@childarisetn.org',
      href: 'mailto:bethany@childarisetn.org',
      description: 'We respond within one business day',
    },
    {
      title: 'Phone',
      details: '(615) 490-1844',
      href: 'tel:+16154901844',
      description: 'Monday–Friday, 9:00 AM – 5:00 PM CST',
    },
    {
      title: 'Location',
      details: 'Nashville, Tennessee',
      description: 'Serving families across the state',
    },
  ];

  // Check if reCAPTCHA is configured
  const hasRecaptcha = typeof process !== 'undefined' && process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  return (
    <article>
      {/* Google reCAPTCHA v3 Script - only load if configured */}
      {hasRecaptcha && (
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}`}
          strategy="afterInteractive"
          onLoad={() => {
            if (window.grecaptcha) {
              window.grecaptcha.ready(() => {
                setRecaptchaLoaded(true);
              });
            }
          }}
        />
      )}
      <PageHero
        title="Contact us"
        subtitle="Questions about our programs, partnerships, or how to get involved? We welcome correspondence and will respond within one business day."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact' },
        ]}
        image="/images/bethanyimages/IMG_1078.webp"
        imageAlt="Child Arise Tennessee team connecting with families and community partners"
        imageAspect="3/4"
      >
        <div className="actions">
          <button
            type="button"
            className="btn-primary contact-jump"
            onClick={() => {
              const section = document.getElementById('contact-form');
              section?.focus({ preventScroll: true });
              section?.scrollIntoView({
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
              });
            }}
          >
            Send a message
          </button>
          <Link href="/services" className="btn-ghost">
            View our services
          </Link>
        </div>
      </PageHero>

      <section className="tone-light section-divider">
        <div className="section-container contact-invitation">
          <div>
            <span className="section-label">We&apos;re here</span>
            <p>One business day response</p>
          </div>
          <p>
            Reaching out is often the first step toward support — whether you are a caregiver,
            a partner organization, or someone who wants to help. We read every message.
          </p>
        </div>
      </section>

      <section className="editorial-section section-divider">
        <div className="section-container">
          <header className="contact-header">
            <div>
              <span className="section-label">Reach us directly</span>
              <h2>Ways to connect</h2>
            </div>
            <p className="prose-reading-lg">
              Prefer email or a phone call? Use any of the channels below — or send us a message
              using the form.
            </p>
          </header>
          <dl className="contact-directory">
            {contactInfo.map(({ title, details, href, description }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{href ? <a href={href}>{details}</a> : details}</dd>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact-form" tabIndex={-1} className="section-divider" aria-labelledby="contact-title">
        <div className="section-container contact-compose">
          <header className="editorial-section">
            <span className="section-label">Correspondence</span>
            <h2 id="contact-title">Send a message</h2>
            <p className="prose-reading">
              Complete the form and our team will reply to your email address. For urgent
              matters, call us directly.
            </p>
            <ul>
              <li>Program and service inquiries</li>
              <li>Volunteer and partnership interest</li>
              <li>Donation and media questions</li>
            </ul>
          </header>

          <form onSubmit={handleSubmit} className="contact-form editorial-section">
            <div className="contact-pair">
              <div>
                <label htmlFor="name">
                  Full name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label htmlFor="email">
                  Email address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div className="contact-pair">
              <div>
                <label htmlFor="phone">
                  Phone number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="(615) 490-1844"
                />
              </div>

              <div>
                <label htmlFor="subject">
                  Subject *
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select a topic</option>
                  <option value="general">General inquiry</option>
                  <option value="volunteer">Volunteer opportunities</option>
                  <option value="donation">Donation questions</option>
                  <option value="services">Program services</option>
                  <option value="partnership">Partnership opportunities</option>
                  <option value="media">Media inquiry</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={6}
                placeholder="Tell us how we can help…"
              />
            </div>

            <div className="sr-only" aria-hidden="true">
              <label htmlFor="website">Website (leave blank)</label>
              <input
                type="text"
                id="website"
                name="website"
                value={formData.website}
                onChange={handleInputChange}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            {error && (
              <div className="contact-error" role="alert">
                {error}
              </div>
            )}

            <div className="actions">
              <button type="submit" className="btn-primary" disabled={isSubmitting}>
                {isSubmitting ? 'Sending…' : 'Send message'}
              </button>
              <p>
                Or call{' '}
                <a href="tel:+16154901844" className="text-link">
                  (615) 490-1844
                </a>
              </p>
            </div>
          </form>
        </div>
      </section>

      <section className="tone-accent editorial-section">
        <div className="section-container cta-layout">
          <div>
            <span className="section-label">While you&apos;re here</span>
            <h2>Explore how Child Arise supports families</h2>
            <p>
              From counseling referrals to family connection and caregiver support — learn about
              our programs or find ways to get involved across Tennessee.
            </p>
          </div>
          <div className="actions">
            <Link href="/services" className="btn-primary">
              Our services
            </Link>
            <Link href="/get-involved" className="btn-ghost">
              Get involved
            </Link>
            <Link href="/donate" className="text-link">
              Make a donation →
            </Link>
          </div>
        </div>
      </section>

      {isSuccess && (
        <div className="contact-status" role="status">
          <strong>Message sent</strong>
          <p>Thank you — we&apos;ll be in touch soon. Check your inbox for confirmation.</p>
        </div>
      )}
    </article>
  );
}

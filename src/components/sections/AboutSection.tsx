import Image from 'next/image';
import Link from 'next/link';
import { FadeInSection } from '@/components/ui/FadeIn';

export function AboutSection() {
  return (
    <FadeInSection className="editorial-section tone-warm section-divider">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="section-label">Our Mission</span>
            <h2 className="mb-5 max-w-[18ch]">Access. Acceptance. Advocacy.</h2>
            <div className="pull-quote mb-6">
              <p className="prose-reading-lg text-ink">
                Child Arise partners with schools to support students impacted by parental incarceration through student groups, caregiver connection, school collaboration, and coordinated access to essential resources.
              </p>
            </div>
            <div className="prose-reading prose-stack max-w-[36rem]">
              <p>
                Every child deserves access to the relationships, opportunities, and resources they need; acceptance without stigma or judgment; and advocacy that helps ensure their needs and experiences are seen, understood, and represented.
              </p>
            </div>
            <div className="mt-8">
              <Link href="/about" className="btn-ghost">
                Our mission and four pillars
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="photo-wrap relative aspect-[4/3] lg:aspect-[5/4] bg-paper-alt">
              <Image
                src="/images/heronew.webp"
                alt="Mentorship and community support in action"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </div>
            <p className="font-sans text-sm text-ink-soft mt-3 max-w-md">
              Community programs connecting children with mentorship, support, and belonging.
            </p>
          </div>
        </div>
      </div>
    </FadeInSection>
  );
}

export default AboutSection;

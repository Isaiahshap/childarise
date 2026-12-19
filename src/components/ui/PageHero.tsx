import Image from 'next/image';
import { Breadcrumbs, type BreadcrumbItem } from '@/components/ui/Breadcrumbs';
import './page-hero.css';

interface PageHeroProps {
  title: React.ReactNode;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  children?: React.ReactNode;
  meta?: React.ReactNode;
  image?: string;
  imageAlt?: string;
  imageAspect?: string;
  media?: React.ReactNode;
}

export function PageHero({
  title, subtitle, breadcrumbs, children, meta, image, imageAlt, imageAspect, media,
}: PageHeroProps) {
  const intro = (
    <div className="page-intro">
      {subtitle && <p>{subtitle}</p>}
      {children}
      {meta && <div className="page-meta">{meta}</div>}
    </div>
  );

  return (
    <section className="page-hero section-container">
      {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
      <div className={image ? 'page-spread' : 'page-spread title-spread'}>
        <header>
          <h1>{title}</h1>
          {image && intro}
        </header>
        {image ? (
          <div className={imageAspect ? "page-photo portrait-photo" : "page-photo"} style={{ aspectRatio: imageAspect }}>
            <Image src={image} alt={imageAlt ?? ''} fill sizes="(max-width: 850px) 90vw, 43vw" priority />
          </div>
        ) : intro}
      </div>
      {media}
    </section>
  );
}

import type { MetadataRoute } from 'next';

const baseUrl = 'https://childarisetn.org';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes = [
    '',
    '/about',
    '/about/staff',
    '/about/resources',
    '/about/find-support',
    '/services',
    '/get-involved',
    '/contact',
    '/donate',
    '/privacy',
    '/terms',
    '/accessibility',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === '' || route === '/about/find-support' ? 'weekly' : 'monthly',
    priority:
      route === ''
        ? 1
        : route === '/about/find-support' || route === '/services' || route === '/contact'
          ? 0.9
          : 0.7,
  }));
}

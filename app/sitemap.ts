import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { countryPages } from '@/lib/countries';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number, MetadataRoute.Sitemap[number]['changeFrequency']][] = [
    ['/', 1, 'weekly'], ['/about', 0.8, 'monthly'], ['/services', 0.9, 'monthly'], ['/destinations', 0.9, 'monthly'],
    ['/contact', 0.9, 'monthly'], ['/appointment', 0.9, 'monthly'], ['/track', 0.6, 'monthly'], ['/privacy-policy', 0.3, 'yearly'], ['/terms', 0.3, 'yearly'],
  ];
  const tools = ['', '/canada-crs-calculator', '/canada-fsw-calculator', '/canada-pnp-assessment', '/australia-points-calculator', '/new-zealand-points-calculator', '/uk-visa-calculator', '/usa-visa-assessment', '/germany-opportunity-card', '/clb-calculator', '/french-clb-calculator', '/processing-times', '/document-checklists', '/visa-refusal-analysis', '/interview-practice', '/sop-assistant', '/pathway-finder'];
  pages.push(['/glossary', 0.6, 'monthly']);
  pages.push(...countryPages.map((c) => [`/destinations/${c.slug}`, 0.8, 'monthly'] as (typeof pages)[number]));
  pages.push(...tools.map((t) => [`/tools${t}`, 0.7, 'monthly'] as (typeof pages)[number]));
  return pages.map(([path, priority, changeFrequency]) => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency, priority }));
}

/**
 * Central SEO configuration: site URL, default copy and structured data.
 * Nothing in here is rendered visibly in the UI.
 */

// The live site is served on the www host; canonical URLs and OG tags must match it.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.mikedebastiani.ch').replace(/\/$/, '');

export const SITE_NAME = 'Mike De Bastiani';

export const DEFAULT_TITLE = 'Mike De Bastiani – UX & Product Designer';

export const DEFAULT_DESCRIPTION =
  'Portfolio of Mike De Bastiani, a UX Designer in Switzerland. Case studies on research-driven, structured product design, from problem framing to prototypes.';

const SOCIAL_PROFILES = [
  'https://www.linkedin.com/in/mike-de-bastiani-aab161290',
  'https://github.com/mike-debastiani',
  'https://www.behance.net/mikedebastiani1',
];

/**
 * schema.org structured data (JSON-LD) for the person and the website.
 * Helps search engines show the right name, role and profiles.
 */
export function getPersonJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: 'en',
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: SITE_NAME,
        url: SITE_URL,
        jobTitle: 'UX Designer',
        description:
          'UX Designer pursuing a Master’s in Human-Centered Digital Innovation, focused on in-depth research, structured problem solving and AI-assisted workflows.',
        address: {
          '@type': 'PostalAddress',
          addressRegion: 'Aargau',
          addressCountry: 'CH',
        },
        knowsAbout: [
          'UX Design',
          'UX Research',
          'Product Design',
          'Requirements Engineering',
          'Prototyping',
          'Human-Centered Design',
          'AI-assisted workflows',
        ],
        award: ['Zeix Award 2026'],
        sameAs: SOCIAL_PROFILES,
      },
    ],
  };
}

/**
 * Search engines cut descriptions after roughly 160 characters.
 * Shortens long CMS text at a sentence end, or else at a word boundary.
 */
export function toMetaDescription(text: string, maxLength = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;

  const slice = clean.slice(0, maxLength);
  const sentenceEnd = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('! '), slice.lastIndexOf('? '));
  if (sentenceEnd >= 80) return slice.slice(0, sentenceEnd + 1);

  const wordEnd = slice.slice(0, maxLength - 1).lastIndexOf(' ');
  return `${slice.slice(0, wordEnd > 0 ? wordEnd : maxLength - 1).replace(/[,;:.\s]+$/, '')}…`;
}

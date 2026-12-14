import config from '~/config.json';
import seoData from '~/data/seo.json';

const siteUrl = String(config.url || '').replace(/\/$/, '');

export const DEFAULT_KEYWORDS = seoData.defaultKeywords;
export const SEO_PAGES = seoData.pages;

export function absoluteUrl(pathname = '/') {
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (path === '/') return `${siteUrl}/`;
  return `${siteUrl}${path.replace(/\/$/, '')}/`;
}

export function keywordsToString(keywords = DEFAULT_KEYWORDS) {
  return [...new Set(keywords.filter(Boolean))].join(', ');
}

export function getPageSeo(pathname = '/') {
  const normalized = pathname.replace(/\/$/, '') || '/';
  return SEO_PAGES[normalized] || null;
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: config.name,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/logo.png`,
    email: config.email,
    telephone: config.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: config.location || 'Kigali',
      addressCountry: 'RW',
    },
    sameAs: [
      config.instagram ? `https://www.instagram.com/${config.instagram}` : null,
    ].filter(Boolean),
    knowsAbout: [
      'Web development',
      'Mobile app development',
      'SEO optimization',
      'Website hosting',
      'Payment gateway integration',
      'SMS notification gateway',
      'Email notification gateway',
      'Embedded system design',
      'Automation system design',
      'IoT systems',
    ],
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: config.name,
    url: `${siteUrl}/`,
    description:
      'Web development, mobile apps, SEO, hosting, payment and messaging gateways, embedded systems, and automation by EMBEDIXE.',
    publisher: {
      '@type': 'Organization',
      name: config.name,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/articles/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function professionalServiceJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: config.name,
    url: `${siteUrl}/`,
    image: `${siteUrl}/social-image.png`,
    description:
      'EMBEDIXE provides web development, mobile apps, SEO, hosting, payment gateway integration, SMS and email notification gateways, embedded system design, and automation systems.',
    areaServed: ['RW', 'Africa', 'Worldwide'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: config.location || 'Kigali',
      addressCountry: 'RW',
    },
    telephone: config.phone,
    email: config.email,
    priceRange: '$$',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Technology services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Web development',
            description: 'Custom websites, web apps, and business systems.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Mobile app development',
            description: 'Android, iOS, and cross-platform mobile applications.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'SEO and hosting',
            description: 'Search optimization, hosting, domains, SSL, and maintenance.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Payment, SMS and email gateways',
            description: 'Payment, SMS, and email notification gateway integrations.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Embedded and automation systems',
            description: 'Embedded system design, automation, IoT, and monitoring dashboards.',
          },
        },
      ],
    },
  };
}

export function breadcrumbJsonLd(pathname = '/') {
  const page = getPageSeo(pathname);
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${siteUrl}/`,
    },
  ];

  if (page && page.path !== '/') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: page.title.split('—')[0].trim(),
      item: absoluteUrl(page.path),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  };
}

export function homeJsonLd() {
  return [organizationJsonLd(), websiteJsonLd(), professionalServiceJsonLd()];
}

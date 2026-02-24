import type { Metadata } from 'next';

const siteUrl = 'https://landauadvisers.com';

export const siteMetadata = {
  name: 'Landau Advisers',
  description: 'Portland-based management consulting firm. Over 20 years of experience driving operational excellence, leadership development, and business transformation. Saved clients $100M+.',
  url: siteUrl,
  phone: '(503) 475-1199',
  email: 'robert@landauadvisers.com',
  address: {
    city: 'Portland',
    state: 'OR',
    country: 'US',
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/robertklandau/',
  },
};

export function generatePageMetadata({
  title,
  description,
  path = '',
  image,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
}): Metadata {
  const url = `${siteUrl}${path}`;
  const ogImage = image || `${siteUrl}/images/og-default.jpg`;

  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteMetadata.name,
      images: [{ url: ogImage, width: 1200, height: 630 }],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Landau Advisers LLC',
  description: siteMetadata.description,
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  telephone: '+15034751199',
  email: 'robert@landauadvisers.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Portland',
    addressRegion: 'OR',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 45.5152,
    longitude: -122.6784,
  },
  priceRange: '$$$',
  areaServed: [
    { '@type': 'City', name: 'Portland' },
    { '@type': 'State', name: 'Oregon' },
    { '@type': 'Country', name: 'United States' },
  ],
  founder: {
    '@type': 'Person',
    name: 'Robert Landau',
    jobTitle: 'Principal Consultant',
    url: `${siteUrl}/about`,
  },
  sameAs: ['https://www.linkedin.com/in/robertklandau/'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Management Consulting Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Operational Excellence' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Operations Turnaround' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Leadership Development' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Executive Coaching' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Management System Redesign' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Training & Development' } },
    ],
  },
};

export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: `${siteUrl}${item.url}`,
  })),
});

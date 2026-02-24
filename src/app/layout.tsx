import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { organizationSchema } from '@/lib/metadata';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Landau Advisers | Management Consulting Portland, OR',
    template: '%s | Landau Advisers',
  },
  description:
    'Portland-based management consulting firm. Over 20 years driving operational excellence, leadership development, and business transformation. Saved clients $100M+. Schedule a free strategy session.',
  metadataBase: new URL('https://landauadvisers.com'),
  alternates: {
    canonical: 'https://landauadvisers.com',
  },
  openGraph: {
    title: 'Landau Advisers | Management Consulting Portland, OR',
    description:
      'Over 20 years driving operational excellence and business transformation. Saved clients $100M+.',
    url: 'https://landauadvisers.com',
    siteName: 'Landau Advisers',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Landau Advisers | Management Consulting Portland, OR',
    description:
      'Over 20 years driving operational excellence and business transformation. Saved clients $100M+.',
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
  verification: {
    // Add Google Search Console verification when available
    // google: 'verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

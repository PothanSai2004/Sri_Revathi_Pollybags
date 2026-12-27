import type { Metadata } from 'next';
import { Montserrat, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppCTA from '@/components/WhatsAppCTA';
import DevConfigBanner from '@/components/DevConfigBanner';
import { SITE_URL, site, displayAddress, social } from '@/lib/site';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Sri Revathi Pollybags | Premium PP Woven Bags Manufacturer in Chittoor',
    template: '%s | Sri Revathi Pollybags',
  },
  description:
    'Leading manufacturer of polypropylene woven bags and custom packaging solutions in Chittoor, Andhra Pradesh. GST & MSME registered. 10,000+ bags daily capacity. Serving AP, Tamil Nadu & Karnataka.',
  keywords: [
    'PP bags manufacturer Chittoor',
    'PP woven bags manufacturer',
    'Custom packaging solutions Andhra Pradesh',
    'Industrial packaging bags',
    'Printed PP bags manufacturer',
    'Polypropylene bags supplier',
    'Packaging solutions South India',
    'Custom printed woven bags',
    'Rice bags manufacturer',
    'Cement bags manufacturer',
  ],
  authors: [{ name: 'Sri Revathi Pollybags' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Sri Revathi Pollybags',
    title: 'Sri Revathi Pollybags | Premium PP Woven Bags Manufacturer',
    description:
      'Manufacturing premium polypropylene woven bags and customized packaging solutions. GST & MSME registered with 10,000+ daily capacity.',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Sri Revathi Pollybags' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sri Revathi Pollybags | PP Bags Manufacturer',
    description: 'Premium PP woven bags & custom packaging solutions in South India.',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    parentOrganization: { '@type': 'Organization', name: site.parent },
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    image: `${SITE_URL}/images/og-image.jpg`,
    description:
      'Leading manufacturer of polypropylene woven bags and custom packaging solutions in Chittoor, Andhra Pradesh.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: displayAddress,
      addressLocality: site.city,
      addressRegion: site.region,
      postalCode: site.postalCode,
      addressCountry: 'IN',
    },
    foundingDate: String(site.foundingYear),
    founder: { '@type': 'Person', name: site.founder },
    areaServed: site.areaServed,
    sameAs: Object.values(social).filter(Boolean),
  };

  return (
    <html lang="en" className={`${montserrat.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          // Escape "<" so no value can ever close the script tag early.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        {/* Without JavaScript, show scroll-reveal content instead of leaving it invisible. */}
        <noscript>
          <style>{'[data-reveal]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-white focus:text-primary-900 focus:shadow-lg"
        >
          Skip to content
        </a>
        <DevConfigBanner />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppCTA />
      </body>
    </html>
  );
}

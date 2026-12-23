import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, Kaushan_Script, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import ChatWidget from '@/components/ChatWidget';
import CookieConsent from '@/components/CookieConsent';
import CursorPlane from '@/components/CursorPlane';
import MotionLayer from '@/components/MotionLayer';
import { site } from '@/lib/site';

const display = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-display-face', display: 'swap' });
const body = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body-face', display: 'swap' });
const script = Kaushan_Script({ subsets: ['latin'], weight: '400', variable: '--font-script-face', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Immigration Consultant in Tarn Taran`,
    template: `%s | ${site.name}`,
  },
  description:
    'CanVision Immigration & Consultancy in Tarn Taran, Punjab offers guidance for student visas, work visas, visitor visas, permanent residency and immigration consultation for destinations worldwide.',
  keywords: [
    'CanVision Immigration & Consultancy', 'Immigration Consultant Tarn Taran', 'Immigration Consultancy', 'Study Abroad Consultant',
    'Student Visa Consultancy', 'Work Visa Guidance', 'Visitor Visa Assistance', 'Permanent Residency Guidance', 'Immigration Consultation',
    'Worldwide Immigration Services',
  ],
  applicationName: site.name,
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_IN',
    url: '/',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${site.name} – ${site.tagline}` }],
  },
  twitter: { card: 'summary_large_image', images: ['/og-image.png'] },
  robots: { index: true, follow: true },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: '#071B46', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${site.url}/#organization`,
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  logo: `${site.url}/logo.png`,
  image: `${site.url}/og-image.png`,
  telephone: site.phoneE164,
  email: site.email,
  areaServed: 'Worldwide',
  address: {
    '@type': 'PostalAddress',
    ...(site.address.street ? { streetAddress: site.address.street } : {}),
    ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.countryCode,
  },
  sameAs: Object.values(site.social).filter(Boolean),
  knowsAbout: ['Student visas', 'Work visas', 'Visitor visas', 'Permanent residency', 'Immigration consultation'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${script.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-red focus:px-5 focus:py-3 focus:text-white">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
        <ChatWidget />
        <CookieConsent />
        {site.cursorPlane && <CursorPlane />}
        <MotionLayer />
      </body>
    </html>
  );
}

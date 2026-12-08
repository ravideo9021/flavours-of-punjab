import localFont from 'next/font/local';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileActionBar from '@/components/MobileActionBar';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import OrderSheet from '@/components/OrderSheet';
import OrderCart from '@/components/OrderCart';
import Motion from '@/components/Motion';
import { SITE_URL, site } from '@/data/site';
import { openingHoursSpecification } from '@/lib/hours';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

// Self-hosted, subset fonts (see assets/fonts/README.md).
// Anek, by the Indian foundry Ek Type, is one variable family drawn for Latin
// and Gurmukhi together, with width (75-100) and weight (400-800) axes: the
// condensed capitals for headings and the normal width for text are one font.
const anek = localFont({
  src: [{ path: '../assets/fonts/AnekLatin-Variable.woff2', weight: '400 800', style: 'normal' }],
  display: 'swap',
  variable: '--font-anek',
  declarations: [{ prop: 'font-stretch', value: '75% 100%' }],
  fallback: ['system-ui', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
});

// The Gurmukhi half of Anek, plus the rupee sign (the Latin file has none).
const anekGurmukhi = localFont({
  src: [{ path: '../assets/fonts/AnekGurmukhi-Variable.woff2', weight: '400 800', style: 'normal' }],
  display: 'swap',
  variable: '--font-anek-gurmukhi',
  declarations: [
    { prop: 'font-stretch', value: '75% 100%' },
    { prop: 'unicode-range', value: 'U+0A01-0A76, U+20B9, U+25CC, U+0964-0965, U+200C-200D' },
  ],
  adjustFontFallback: false,
  fallback: ['Noto Sans Gurmukhi', 'Gurmukhi MN', 'sans-serif'],
});

// Geist Mono for the small print: times, labels and prices.
const mono = localFont({
  src: [{ path: '../assets/fonts/GeistMono-Variable.woff2', weight: '400 600', style: 'normal' }],
  display: 'swap',
  preload: false,
  variable: '--font-geist-mono',
  adjustFontFallback: false,
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
});

const title = 'Flavours Of Punjab | Authentic Punjabi Restaurant in Rajinder Nagar, Delhi';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: '%s | Flavours Of Punjab' },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: 'Flavours Of Punjab — Authentic Punjabi Family Restaurant',
    description:
      'Smoky tandoori, butter chicken, dal makhni, biryani and fresh breads in Old Rajinder Nagar, New Delhi. Dine-in, takeaway, delivery and catering.',
    locale: 'en_IN',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Flavours Of Punjab — Authentic Punjabi Family Restaurant',
    description: 'Smoky tandoori, butter chicken, dal makhni, biryani and fresh breads in Old Rajinder Nagar, New Delhi.',
  },
  category: 'restaurant',
};

export const viewport = {
  themeColor: '#15110D',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Restaurant',
      '@id': `${SITE_URL}/#restaurant`,
      name: site.name,
      description: site.description,
      url: SITE_URL,
      image: [`${SITE_URL}/opengraph-image.jpg`],
      logo: `${SITE_URL}/icon.svg`,
      telephone: site.phone.e164,
      priceRange: site.priceRange,
      servesCuisine: site.cuisines,
      acceptsReservations: true,
      menu: `${SITE_URL}/menu`,
      hasMap: site.maps.place,
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${site.address.street}, ${site.address.locality}`,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        postalCode: site.address.postalCode,
        addressCountry: site.address.country,
      },
      geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
      openingHoursSpecification: openingHoursSpecification(),
      sameAs: [site.social.instagram, site.order.swiggy, site.order.zomato],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: site.name,
      publisher: { '@id': `${SITE_URL}/#restaurant` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${anek.variable} ${anekGurmukhi.variable} ${mono.variable} no-js`}
      suppressHydrationWarning
    >
      <body>
        <script
          // Lets the CSS hide things that JavaScript will animate in, without
          // hiding anything when scripts are off or fail to load.
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.replace('no-js','js')" }}
        />
        <script
          type="application/ld+json"
          // JSON-LD must be inline; the content is static and escapes "<".
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <MobileActionBar />
        <OrderCart />
        <OrderSheet />
        <Motion />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

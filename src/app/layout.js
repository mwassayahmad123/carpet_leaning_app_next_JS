import './globals.css';
import { Inter, Playfair_Display } from 'next/font/google';
import Script from 'next/script';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingContact from '../components/FloatingContact';

// display: 'optional' — a web font is only used if it is ready by first paint (fonts are preloaded),
// otherwise the size-adjusted fallback stays for that page view. This prevents the font-swap
// layout shift that PageSpeed flagged on mobile (CLS 0.38 from the hero text re-flowing).
const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'optional' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display', display: 'optional' });

const GA_ID = 'G-Y77RLZ5JB1';
const GTM_ID = 'GTM-WJRCPGSG';

export const metadata = {
  metadataBase: new URL('https://fivestarcarpetcleaning.co.uk'),
  title: {
    default: 'Five Star Carpet & Upholstery Cleaning London | Deep Clean',
    template: '%s | Five Star Carpet Cleaning London',
  },
  description:
    'Looking for professional carpet cleaning in London? We offer five-star eco-friendly deep steam cleaning for carpets, rugs & upholstery. Book your clean today!',
  keywords: [
    'carpet cleaning London',
    'upholstery cleaning London',
    'rug cleaning London',
    'deep steam carpet cleaning',
    'professional carpet cleaners near me',
    'eco-friendly carpet cleaning',
    'pet stain removal London',
    'mattress cleaning London',
    'a1carpet cleaning',
    'fivestarcapertservice',
  ],
  authors: [{ name: 'Five Star Carpet Cleaning' }],
  creator: 'Five Star Carpet Cleaning',
  publisher: 'Five Star Carpet Cleaning',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: '/',
    siteName: 'Five Star Carpet Cleaning',
    title: 'Five Star Carpet & Upholstery Cleaning London | Deep Clean',
    description:
      'Professional carpet cleaning London. Five-star eco-friendly deep steam cleaning for carpets, rugs & upholstery. Book today!',
    images: [
      {
        url: '/logo.webp',
        width: 512,
        height: 512,
        alt: 'Five Star Carpet Cleaning London Logo',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Five Star Carpet & Upholstery Cleaning London | Deep Clean',
    description:
      'Professional carpet cleaning London. Five-star eco-friendly deep steam cleaning for carpets, rugs & upholstery. Book today!',
    images: ['/logo.webp'],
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
  icons: {
    icon: '/logo.webp',
    apple: '/logo.webp',
  },
  verification: {
    google: '2NM_A-ykPNz492LWWBZOGanFe_F4ZFvJayRNUxbrYx4',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Five Star Carpet Cleaning',
  image: 'https://fivestarcarpetcleaning.co.uk/logo.webp',
  '@id': 'https://fivestarcarpetcleaning.co.uk',
  url: 'https://fivestarcarpetcleaning.co.uk',
  telephone: '+447871062227',
  email: 'fivestarservicesltduk@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '6 Frith Rd',
    addressLocality: 'London',
    postalCode: 'E11 4EY',
    addressCountry: 'GB',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 51.5674,
    longitude: 0.0094,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '08:00',
    closes: '20:00',
  },
  priceRange: '$$',
  description:
    'Professional carpet cleaning London. Five-star eco-friendly deep steam cleaning for carpets, rugs & upholstery.',
  areaServed: {
    '@type': 'City',
    name: 'London',
  },
  sameAs: ['https://wa.me/447871062227'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        {/* Google tag (gtag.js): the tiny dataLayer setup runs immediately so the pageview is queued;
            the 177 KB gtag.js library is loaded after the page has finished loading (see <Script> below)
            so it doesn't compete with the hero content on slow mobile connections. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');
window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`,
          }}
        />
        {/* Google Tag Manager. The gtm.start push above is what fires the container's page view triggers. */}
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans" suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingContact />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
      </body>
    </html>
  );
}

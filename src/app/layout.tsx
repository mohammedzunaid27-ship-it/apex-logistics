import type { Metadata, Viewport } from 'next'
import { Big_Shoulders, Familjen_Grotesk, Martian_Mono } from 'next/font/google'
import './globals.css'
import { site } from '@/lib/site'
import { organizationSchema, websiteSchema } from '@/lib/schema'
import { JsonLd } from '@/components/JsonLd'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { SmoothScroll } from '@/components/SmoothScroll'
import { RevealObserver } from '@/components/RevealObserver'
import { ContactTracking } from '@/components/ContactTracking'
import { Analytics } from '@vercel/analytics/next'
import { Backdrop } from '@/components/Backdrop'

// Big Shoulders: a condensed industrial grotesque cut from Chicago's
// steel-town signage. Familjen Grotesk for reading, Martian Mono for specs.
const display = Big_Shoulders({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-display-var',
  display: 'swap',
  adjustFontFallback: false,
  fallback: ['Arial Narrow', 'sans-serif'],
})

const body = Familjen_Grotesk({
  subsets: ['latin'],
  variable: '--font-body-var',
  display: 'swap',
})

const mono = Martian_Mono({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-mono-var',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0a0b0c',
  colorScheme: 'dark',
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Steel & Metal Supplier in Johannesburg | Apex Metals',
    template: '%s | Apex Metals',
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    'steel supplier Johannesburg',
    'metal supplier Johannesburg',
    'steel merchant South Africa',
    'stainless steel supplier Johannesburg',
    'aluminium supplier Johannesburg',
    'copper and brass supplier',
    'phosphor bronze Johannesburg',
    'EN19 EN24 steel',
    'Hardox Johannesburg',
    'schedule pipe',
    'metal cut to size',
    'Apex Metals',
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: 'business',
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
  alternates: { canonical: '/' },
  formatDetection: { telephone: true, email: true, address: false },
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
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    url: '/',
    siteName: site.name,
    title: 'Apex Metals | Steel and metal supply, cut to size, delivered nationwide',
    description: site.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Apex Metals | Steel and metal supply in Johannesburg',
    description: site.description,
  },
}

// Runs before first paint: marks JS as available and decides whether the
// intro plays, so the overlay never flashes. It plays once per browser session,
// only when the visit starts on the homepage, and only on screens 1024px and
// wider: on phones it cost about 20 points of Lighthouse performance, and
// visitors arriving from search on a product or guide page go straight to it.
// Search engine crawlers and AI assistants always skip it.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(location.pathname==='/'&&window.matchMedia('(min-width: 1024px)').matches&&!/bot|crawl|spider|slurp|mediapartners|chatgpt|claude|perplexity|gemini/i.test(navigator.userAgent)&&!sessionStorage.getItem('apex-intro-seen')){d.classList.add('intro-play');window.__introFailsafe=setTimeout(function(){d.classList.remove('intro-play')},7000)}}catch(e){}})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-ZA"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </head>
      <body>
        <a href="#main" className="skip-link label">
          Skip to content
        </a>
        <div className="relative min-h-screen">
          <Backdrop />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </div>
        <WhatsAppButton />
        <SmoothScroll />
        <RevealObserver />
        <ContactTracking />
        {/* cookie-free visit counts (Vercel Web Analytics) */}
        <Analytics />
      </body>
    </html>
  )
}

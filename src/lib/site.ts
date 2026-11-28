// Single source of truth for business details. Change them here and every
// page, the footer, the structured data and the legal pages pick them up.

// The live address. Vercel serves the site on www and 308-redirects the bare
// domain to it, so canonicals, the sitemap and structured data must use www too:
// pointing them at the bare domain sends Google to a redirect from every page.
function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')
  return 'https://www.apexmetals.co.za'
}

export const site = {
  name: 'Apex Metals',
  legalName: 'Apex Metals',
  url: resolveSiteUrl(),
  yearsInTrade: 20,
  tagline: 'Steel and metal supply, cut to size, delivered nationwide',
  description:
    'Mild and stainless steel, aluminium, copper, brass, bronze, EN steels and Hardox from Johannesburg. Cut to size and delivered nationwide. 20 years in metal.',
  // info@ for general mail, sales@ for quotes and orders (both hosted at xneelo)
  email: 'info@apexmetals.co.za',
  salesEmail: 'sales@apexmetals.co.za',
  phones: [
    { display: '061 545 6126', tel: '+27615456126' },
    { display: '071 490 7858', tel: '+27714907858' },
  ],
  whatsapp: { display: '061 545 6126', number: '27615456126' },
  // Fill in street, postalCode, geo, mapUrl, hours and profiles once confirmed.
  // Google, ChatGPT, Gemini and the rest match these against the business's
  // Google Business Profile and directory listings, so they must be identical
  // everywhere. Anything left empty is simply left out of the structured data;
  // a guessed address or map pin is worse than none.
  address: {
    street: '' as string,
    locality: 'Johannesburg',
    region: 'Gauteng',
    postalCode: '' as string,
    country: 'ZA',
    countryName: 'South Africa',
  },
  geo: undefined as { latitude: number; longitude: number } | undefined,
  // Google Maps link to the business, once the Business Profile is live
  mapUrl: '' as string,
  // e.g. { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:30', closes: '16:30' }
  hours: [] as { days: string[]; opens: string; closes: string }[],
  // Public profiles of the business: Google Business Profile, Bing Places,
  // Facebook, LinkedIn, directory listings. Used as schema.org sameAs.
  profiles: [] as string[],
  // We deliver nationwide; these are the main centres named on the site
  serviceAreas: [
    'Johannesburg',
    'Pretoria',
    'Ekurhuleni',
    'Vereeniging',
    'Rustenburg',
    'Polokwane',
    'Mbombela',
    'eMalahleni',
    'Bloemfontein',
    'Kimberley',
    'Durban',
    'Richards Bay',
    'Cape Town',
    'Gqeberha',
    'East London',
    'George',
  ],
} as const

export const primaryPhone = site.phones[0]

export function whatsappLink(message = 'Hi Apex Metals, I would like a quote.') {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`
}

export function absoluteUrl(path = '/') {
  return `${site.url}${path === '/' ? '' : path}`
}

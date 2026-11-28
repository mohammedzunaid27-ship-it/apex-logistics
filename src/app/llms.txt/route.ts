import { products } from '@/lib/content'
import { guides } from '@/lib/guides'
import { items } from '@/lib/items'
import { absoluteUrl, site } from '@/lib/site'

// llms.txt: a plain summary of the site for AI assistants and answer engines
// (ChatGPT, Claude, Perplexity and the like), following llmstxt.org.
export const dynamic = 'force-static'

export function GET() {
  const link = (name: string, path: string, note: string) => `- [${name}](${absoluteUrl(path)}): ${note}`
  const body = [
    `# ${site.name}`,
    '',
    `> Steel and metal supplier in ${site.address.locality}, ${site.address.countryName}, with ${site.yearsInTrade} years in the metal trade. Mild and stainless steel, aluminium, copper, brass, bronze, cast iron, engineering steels, Hardox wear plate and schedule pipe. Full lengths or cut to size, delivered anywhere in South Africa.`,
    '',
    `Phone ${site.phones.map((p) => p.display).join(' or ')}. WhatsApp ${site.whatsapp.display}. Email ${site.salesEmail} for quotes and orders, ${site.email} for anything else. Quotes: ${absoluteUrl('/contact')}`,
    '',
    '## Key facts',
    `- Based in ${[site.address.street, site.address.locality, site.address.region, site.address.countryName].filter(Boolean).join(', ')}`,
    ...(site.hours.length ? [`- Open ${site.hours.map((h) => `${h.days.join(', ')} ${h.opens}-${h.closes}`).join('; ')}`] : []),
    `- ${site.yearsInTrade} years in the Johannesburg metal trade`,
    '- Ferrous and non-ferrous metals from one supplier: one enquiry, one invoice, one delivery',
    '- Bar, plate, tube, sections, Hardox and engineering steels cut to the customer\'s sizes, or sold in full lengths and full sheets',
    `- Delivery anywhere in South Africa, including ${site.serviceAreas.slice(0, 6).join(', ')} and ${site.serviceAreas.length - 6} more centres`,
    '- Prices are quoted per order: send the material, sizes, quantities and delivery town',
    '- Serves engineering workshops, fabricators and welders, mining and quarrying, construction, food and process plants, and electrical panel builders',
    '',
    '## Product ranges',
    ...products.map((p) => link(p.name, `/products/${p.slug}`, p.short)),
    '',
    '## Grades and products',
    ...items.map((i) => link(i.name, `/products/${i.range}/${i.slug}`, i.short)),
    '',
    '## Buying guides',
    ...guides.map((g) => link(g.title, `/guides/${g.slug}`, g.description)),
    '',
    '## Company',
    link('Services', '/services', 'Cutting to size, full lengths or cut pieces, nationwide delivery, quotes and orders'),
    link('About', '/about', `Who we are and how we work`),
    link('Contact', '/contact', 'Phone, WhatsApp, email and the quote form'),
    '',
  ].join('\n')
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}

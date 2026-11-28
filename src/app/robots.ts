import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/site'

// Every crawler may read the whole site except the quote API. The AI search
// and assistant crawlers are named explicitly so the intent is on record: a
// crawler named in its own group ignores the * group, so each repeats the rule.
const aiCrawlers = [
  // Google AI Overviews, AI Mode and Gemini use Googlebot; Google-Extended
  // covers Gemini training and grounding
  'Googlebot',
  'Google-Extended',
  // Bing, which also feeds Microsoft Copilot and ChatGPT search
  'Bingbot',
  // OpenAI: search index, user-requested visits, training
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  // Anthropic: search index, user-requested visits, training
  'Claude-SearchBot',
  'Claude-User',
  'ClaudeBot',
  // Perplexity
  'PerplexityBot',
  'Perplexity-User',
  // Apple: Siri and Spotlight, and Apple Intelligence
  'Applebot',
  'Applebot-Extended',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
      { userAgent: aiCrawlers, allow: '/', disallow: ['/api/'] },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}

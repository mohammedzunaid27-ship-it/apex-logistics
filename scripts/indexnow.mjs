// Tells Bing (and the other IndexNow engines) which pages changed in this
// deploy, so they are recrawled within minutes instead of whenever the crawler
// next passes. Bing's index feeds Copilot and ChatGPT search. Runs after every
// build (npm "postbuild") but only submits on Vercel production builds, and
// only pages whose sitemap lastmod is recent, so unchanged pages are not
// resubmitted on every deploy. Never fails the build.
import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'

const RECENT_DAYS = 14

if (process.env.VERCEL_ENV !== 'production') {
  console.log('[indexnow] not a production build, skipping')
  process.exit(0)
}

try {
  const root = process.cwd()
  const keyFile = (await readdir(join(root, 'public'))).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))
  if (!keyFile) throw new Error('no key file in public/')
  const key = keyFile.replace('.txt', '')

  const sitemap = await readFile(join(root, '.next/server/app/sitemap.xml.body'), 'utf8')
  const cutoff = Date.now() - RECENT_DAYS * 24 * 60 * 60 * 1000
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)]
    .filter(([, , lastmod]) => Date.parse(lastmod) >= cutoff)
    .map(([, loc]) => loc)

  if (urls.length === 0) {
    console.log('[indexnow] no recently changed pages, nothing to submit')
    process.exit(0)
  }

  const host = new URL(urls[0]).host
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation: `https://${host}/${keyFile}`, urlList: urls }),
    signal: AbortSignal.timeout(10000),
  })
  console.log(`[indexnow] submitted ${urls.length} URLs: HTTP ${res.status}`)
} catch (err) {
  console.warn(`[indexnow] skipped: ${err.message}`)
}

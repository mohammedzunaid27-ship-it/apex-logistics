'use client'

import { useEffect } from 'react'
import { track } from '@vercel/analytics'

// Counts taps on call, WhatsApp and email links anywhere on the site, so the
// analytics show which contact route people use. Custom events only appear in
// Vercel Web Analytics on plans that include them; elsewhere this is a no-op.
export function ContactTracking() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.('a[href]')
      const href = a?.getAttribute('href') ?? ''
      const kind = href.startsWith('tel:')
        ? 'Call'
        : href.startsWith('https://wa.me/')
          ? 'WhatsApp'
          : href.startsWith('mailto:')
            ? 'Email'
            : null
      if (kind) track('Contact tap', { kind, page: window.location.pathname })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}

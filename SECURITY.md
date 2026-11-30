# Security notes

What these templates actually do, what they do not do, and what the hosting account must add. Written so it can be handed to a buyer without overclaiming.

## Built into the pages

- **No third-party code.** No CDN, no analytics, no tracking pixels, no external fonts, no embeds, no iframes. Every file the page loads comes from the same folder, so there is no third-party supply-chain surface and nothing leaks visitor data to another company.
- **Content-Security-Policy meta tag** on every page:
  `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'none'; form-action 'none'; object-src 'none'; base-uri 'none'`
  Scripts must be the site's own file, so injected markup cannot run JavaScript. `connect-src 'none'` blocks fetch/XHR/WebSocket exfiltration. `base-uri 'none'` blocks `<base>` tag hijacking. `object-src 'none'` blocks plugins.
- **`style-src` allows inline styles.** The templates use a few inline `style=""` attributes for image cropping. CSS cannot execute JavaScript in a modern browser, so this is a small, accepted trade-off, not a claim of perfect lockdown.
- **No forms post anywhere.** `form-action 'none'`. The clinic booking form never sends data: it validates on the device and opens a WhatsApp message with the details pre-filled. Nothing is stored on the site.
- **No cookies and no server.** The only thing saved is the language choice, in the visitor's own `localStorage`. There is no database, no login, no admin panel and no server-side code, so there is nothing to inject into, nothing to breach and no personal data at rest.
- **Link hygiene.** Every external link carries `rel="noopener noreferrer"` and opens in a new tab; `Referrer-Policy` is `strict-origin-when-cross-origin`.
- **Input handling.** The only user input is the booking form. It is length-limited, validated against fixed patterns, and written to the page with `textContent`, never `innerHTML`.
- **Accessibility and safety.** Skip links, visible focus, keyboard-operable tabs and menus, reduced-motion support, no autoplaying media.

## What the host must add

Meta tags cannot set every header. On GitHub Pages, Cloudflare Pages or Netlify, add these response headers (Cloudflare Pages: `_headers` file; Netlify: `_headers` file; GitHub Pages does not allow custom headers):

```
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'none'; form-action 'none'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), camera=(), microphone=(), payment=(), usb=()
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

`frame-ancestors 'none'` (clickjacking protection) and HSTS only work as real headers, which is why they are listed here and not in the meta tag.

## Honest limits

- HTTPS comes from the host, not from the template. All three hosts above issue it free; a custom domain needs its certificate enabled.
- A static site cannot be "hacked" through a database it does not have, but it is not immune to a compromised hosting account, a stolen domain or a buyer pasting untrusted third-party scripts into the page later. Keep the hosting account's two-factor on.
- Nothing here protects the visitor's device or WhatsApp. The WhatsApp handoff leaves the site and continues in WhatsApp under WhatsApp's own security.
- The sample images and copy are placeholders. Publishing a real business site means replacing them, and keeping the published claims true.

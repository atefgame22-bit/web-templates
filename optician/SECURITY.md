# Security notes

What this template does, what it does not do, and what the hosting account should add.

## Built into the page

- **No third-party code.** No CDN, no analytics, no tracking pixels, no external fonts, no embeds, no iframes, no image files. The page loads exactly two files from its own folder.
- **Content-Security-Policy meta tag:**
  `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'none'; form-action 'none'; object-src 'none'; base-uri 'none'`
  Scripts must be the site's own file, so injected markup cannot run JavaScript. `connect-src 'none'` blocks fetch/XHR/WebSocket exfiltration.
- **No forms at all.** `form-action 'none'`. Nothing is submitted and nothing is stored. Contact is a WhatsApp or phone link, so no personal or payment details ever reach a server through this page.
- **No cookies.** The only storage is one `localStorage` key that remembers the visitor's language choice on their own device.

## What the host should add

These headers can only be set by the hosting account, not by an HTML file:

- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY` (or CSP `frame-ancestors 'none'`)
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

Static hosts such as GitHub Pages, Netlify and Cloudflare Pages each document how to set these.

## Honest limits

- A static page cannot stop a determined attacker from copying its design. No template can.
- The WhatsApp and phone links open the visitor's own apps; their content is not controlled by this page.

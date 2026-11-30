# Three responsive website templates

A small pack of three complete, single-file websites built for small businesses. Each one works offline, needs no build step and no plugins, and can be published free on GitHub Pages or Cloudflare Pages.

| Folder | Business type | Style |
|---|---|---|
| `sites/restaurant/` | Restaurant / grill | Dark, warm, editorial. Menu with category tabs. |
| `sites/clinic/` | Clinic / dental studio | Light, calm, medical. Booking form that opens WhatsApp. |
| `sites/store/` | Small online shop | Dark, product-led. Category filter, product grid. |

## What is in each template

- One `index.html` with the CSS and JavaScript inside. Drop it on any host and it runs.
- A small `assets/` folder with the images used by that page.
- English and Arabic content in the same file, with a language button in the header that switches text direction (LTR / RTL) and remembers the choice.
- Responsive layout from 360 px phones to wide desktops, with a working mobile menu.
- Keyboard-accessible navigation, visible focus rings, skip links, and reduced-motion support.

## What it does not do

These are static pages. There is no database, no admin panel and no payment processing. Contact and ordering work through `tel:`, `mailto:` and WhatsApp links, which is what most small businesses actually use. The clinic form does not store anything: it prepares a WhatsApp message on the visitor's device.

If a buyer needs a real contact form or an online shop with a cart, that is a separate job: connect a form service or a store platform and keep the same design.

## How to use one

1. Open the template's `index.html` in a text editor.
2. Replace the sample text, prices and names. Every piece of sample copy is marked in the footer notice; delete that notice once the real content is in.
3. Replace the files in `assets/` with the business's own photos. Keep the same file names and the layout will not move.
4. Replace the phone numbers: search for `tel:+20` and for `wa.me/`. In the clinic template also change `CLINIC_WHATSAPP` near the bottom of the script.
5. Publish: create a free GitHub account, make a repository, upload the folder, turn on Pages. Or drag the folder into Cloudflare Pages. Both give HTTPS on a free subdomain, and a custom domain can be attached later.

## Security notes (already applied)

- No third-party scripts, fonts, trackers or CDNs. Nothing loads from another server, so there is no supply-chain surface and the page works offline.
- A Content-Security-Policy meta tag restricts the page to its own files. When hosting, also send it as a real HTTP header and add `frame-ancestors 'none'` there.
- `rel="noopener noreferrer"` on every external link, `referrer` policy set to `strict-origin-when-cross-origin`.
- No form posts anywhere and no user input is written into the page. The clinic form validates on the device and hands off to WhatsApp.
- No cookies. The language choice is stored in `localStorage` on the visitor's own device.

## License

See `LICENSE.txt`. In short: one purchase, one business, unlimited edits by that owner. Do not resell or redistribute the template itself as a template.

## Images

The photographs in `assets/` were generated for this pack and are included for use inside these templates. Replace them with the client's own photos before publishing a real business site; that is better for the client and avoids showing the same picture on two sites.

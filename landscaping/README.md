# GREENHAND — garden and landscaping service website template

A one-page site for a garden and landscaping service that needs a page with services, seasonal care and quote requests. No build step, no plugins, no database.

**Demo:** https://atefgame22-bit.github.io/web-templates/landscaping/

## What is in the folder

| File | What it is |
|---|---|
| `index.html` | The whole page: markup, CSS and copy, in English and Arabic. |
| `assets/app.js` | Language toggle (remembers the choice), mobile menu, smooth anchors. |
| `LICENSE.txt` | Single-business licence. |
| `SECURITY.md` | What the page does and does not do, and the headers the host should add. |

No image files. Image areas use CSS gradients as labelled placeholders.

## How to edit

1. Open `index.html` in any text editor.
2. Every visible sentence appears twice: `data-en="..."` for English and `data-ar="..."` for Arabic. Change both to your own text.
3. Colours live in the `:root` block at the top of the `<style>` section.
4. To add a photo, put the file in `assets/` and replace the matching `<div class="art ph" ...>` block with an `<img>` tag.
5. The contact buttons point to a sample WhatsApp number. Search for `201000000000` and replace it with your own number.

## Languages

The ع / EN button flips the whole page between English and Arabic (right-to-left). The choice is remembered in the visitor's browser.

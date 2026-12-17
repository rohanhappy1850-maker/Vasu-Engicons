# Vasu Engicons Private Limited — Website

Real estate website for **Vasu Engicons Private Limited**, Patna, Bihar.
Established **2002** · CMD & CEO: **Kaushal Kishor Singh** · Director: **Sanju Devi**

## Files

- `index.html` — all page content and sections
- `css/style.css` — design system, layout, animations, responsive styles
- `js/main.js` — mobile menu, scroll reveal, counters, active nav, enquiry form
- `assets/plotting-plan.png` — plotted layout image used in the Project section
- `assets/hero-bg.mp4` / `assets/hero-poster.jpg` — hero background video and its poster

## Contact details used on the site

| Detail | Value |
| --- | --- |
| Office | 203–202, Ashiyana Tower, Gandhi Maidan, Patna, Bihar |
| Phone | +91 80833 45194 · +91 99557 94909 |
| WhatsApp | +91 80833 45194 |
| Email | kishorsingh123456@gmail.com |

The enquiry form opens WhatsApp with the visitor's message pre-filled
(number is set in `js/main.js` as `WHATSAPP_NUMBER`). There is no backend.

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Easy edits

- **Text / sections** → `index.html`
- **Project details** → the `#project` section in `index.html` (Vasu Greater
  Super Deluxe City plotting plan: plot types, amenities and sizes)
- **Colors, fonts, spacing** → the `:root` block at the top of `css/style.css`
- **Phone / WhatsApp number** → search for `8083345194` in the HTML and JS
- **Email** → search for `kishorsingh123456@gmail.com`

## Deploy

Any static host works: GitHub Pages, Netlify, Vercel, Cloudflare Pages.
Upload the contents of this folder as-is.

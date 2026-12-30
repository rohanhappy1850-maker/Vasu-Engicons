# Vasu Engicons Private Limited — Website

Real estate website for **Vasu Engicons Private Limited**, Patna, Bihar.
Established **2002** · CMD, CEO & M.D.: **Kaushal Kishor Singh** · Director: **Sanju Devi**

## Files

- `index.html` — all page content and sections
- `css/style.css` — design system, layout, animations, responsive styles
- `css/carousel.css` — Curved Lens carousel design (edit here to restyle it)
- `js/main.js` — mobile menu, scroll reveal, counters, active nav, enquiry form
- `js/carousel.js` — Curved Lens behaviour: WebGL lens shader, spring/flick
  physics, drag, keyboard, prev/next; the `SLIDES` array at the top holds content
- `assets/carousel/01-hospital.jpg` … `assets/carousel/12-complete-township.jpg` —
  1200×900 clean amenity photos (no text/banner overlays) used in the Curved Lens carousel
- `assets/plotting-plan.pdf` — full plotting plan of Vasu Greater Super Deluxe City (view/download link in the Project section)
- `assets/vasu-greater-brochure.pdf` — Vasu Greater Super Deluxe City brochure (tagline "घर हो तो ऐसा", 15 amenities & connectivity details, M.D. contact)
- `assets/incorporation-certificate.png` / `assets/incorporation-certificate.pdf` — Certificate of Incorporation (CIN U45200BR2002PTC009883, incorporated 06 August 2002), shown in the `#certificate` section with a view/download link
- `assets/hero-bg.mp4` / `assets/hero-poster.jpg` — hero background video and its poster
- `robots.txt`, `sitemap.xml` — search engine files pointing to https://vasuengicons.com

## Contact details used on the site

| Detail | Value |
| --- | --- |
| Office | 203–202, Ashiyana Tower, Gandhi Maidan, Patna, Bihar |
| Phone | +91 80833 45194 · +91 99557 94909 · +91 95464 86875 (M.D.) |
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

## Domain

Live domain: **https://vasuengicons.com** (Netlify site: `vasu-engicons.netlify.app`).
Canonical URL, Open Graph / Twitter tags and JSON-LD in `index.html` use this domain,
and the footer links to it.

DNS records to add at the domain registrar (Wix):

| Type | Name / Host | Value |
| --- | --- | --- |
| A | `@` | `75.2.60.5` |
| CNAME | `www` | `vasu-engicons.netlify.app` |

## Deploy

Any static host works: GitHub Pages, Netlify, Vercel, Cloudflare Pages.
Upload the contents of this folder as-is.

## Image credits

The amenity carousel photos in `assets/carousel/` are from [Pexels](https://www.pexels.com)
and used under the [Pexels License](https://www.pexels.com/license/) (free for commercial
use, no attribution required).

| Slide | File | Pexels photo |
| --- | --- | --- |
| Hospital | `01-hospital.jpg` | [#36078152](https://www.pexels.com/photo/36078152/) |
| School | `02-school.jpg` | [#39198178](https://www.pexels.com/photo/39198178/) |
| College | `03-college.jpg` | [#5147363](https://www.pexels.com/photo/5147363/) |
| Park | `04-park.jpg` | [#33610939](https://www.pexels.com/photo/33610939/) |
| Temple | `05-temple.jpg` | [#5756687](https://www.pexels.com/photo/5756687/) |
| Helipad | `06-helipad.jpg` | [#40811412](https://www.pexels.com/photo/40811412/) |
| Community Hall | `07-community-hall.jpg` | [#36151390](https://www.pexels.com/photo/36151390/) |
| Children's Play Area | `08-childrens-play-area.jpg` | [#19336565](https://www.pexels.com/photo/19336565/) |
| Old Age Home | `09-old-age-home.jpg` | [#32465391](https://www.pexels.com/photo/32465391/) |
| Shopping Complex | `10-shopping-complex.jpg` | [#16133567](https://www.pexels.com/photo/16133567/) |
| Wide Roads | `11-wide-roads.jpg` | [#4498352](https://www.pexels.com/photo/4498352/) |
| A Complete Township | `12-complete-township.jpg` | [#38986357](https://www.pexels.com/photo/38986357/) |

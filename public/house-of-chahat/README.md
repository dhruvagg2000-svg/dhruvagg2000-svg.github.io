# House of Chahat — catalogue & WhatsApp enquiry platform

A lightweight, responsive static storefront (HTML / CSS / vanilla JavaScript) built on the existing premium burgundy-and-cream site. There are no accounts, checkout, payments, paid APIs, secret keys or database requirements.

## Project layout

| File / folder | Purpose |
| --- | --- |
| `brand.json` | Single official brand configuration; social links, business contact, analytics, catalogue approval |
| `catalogue.json` | Product records, one stable ID and SKU per product |
| `templates/home.html` | Authoritative home template; edit this, not generated `index.html` |
| `app.js`, `model.js`, `style.css` | Preserved and expanded frontend, cart logic, catalogue filtering |
| `assets/` | Public optimised WebP images and original editorial assets |
| `scripts/import_products.py`, `scripts/optimize_images.py` | Bulk import and optimisation |
| `scripts/catalogue.py`, `scripts/build.py` | Validation, static SEO product pages and dual-target builds |
| `products/<slug>/index.html` | Generated static preview product pages |
| `tests/` | Node and Python regression tests |
| `DEPLOYMENT.md`, `PRODUCTS.md` | Hosting, DNS, product update and launch instructions |

The current connected GitHub repository is `dhruvagg2000-svg/dhruvagg2000-svg.github.io`, with this project at `public/house-of-chahat/`. The supplied dedicated `house-of-chahat` repository was not accessible at development time. The existing GitHub Pages preview is https://dhruvagg2000-svg.github.io/house-of-chahat/. A standalone copy of this folder can be moved into a dedicated repository without changing the site's production URL.

## Local development

Use Python 3.12+ and Node 20+ for tests. From this directory:

```sh
python3 -m http.server 8080
# open http://localhost:8080/
node --test tests/model.test.js
python3 -m pip install -r requirements-import.txt
python3 tests/test_pipeline.py
python3 scripts/build.py --emit-preview
python3 scripts/build.py --mode production --out dist
# review production-root build at http://localhost:8081/
python3 -m http.server 8081 --directory dist
```

Serving over HTTP is required because the structured catalogue loads using fetch.

## Safe launch workflow

The initial 16 records use the brand reference images previously supplied, working descriptive names and generated HOC-REF codes. They are NOT confirmed SKUs or live inventory. The product data marks them `approved: false`, sets material and availability to null, and does not claim new arrival status. Confirm the photographs, names, SKUs, categories, hero/editorial images, stock/material details if known, jewellery care/shipping/returns policies and brand permissions. Set individual approved records to true; set `brand.json` → `catalogueApproved: true` only after client review. Do not approve automatically from filenames.

An approved production build shows only approved product records, removes review labels, creates an indexable sitemap and structured data, and enables real WhatsApp enquiries. Until approved, the production-root review build and GitHub preview remain noindex with copy-only enquiry testing. GitHub Pages is a project showcase only; do not enable commercial order/enquiry submission there. The real catalogue belongs on Cloudflare Pages or another appropriate production host.

## Catalogue & cart features

- Search by name, code, category, subcategory and description; featured/new/name sorting; 24 cards/page. Home shows up to 4 featured and 4 confirmed new arrivals. New Arrivals is hidden when none are supplied.
- Independent static product URLs, image gallery/zoom, saved wishlist and enquiry cart persisted locally. Cart quantities 1–99; user reviews a message with product code, actual link, and quantity before opening WhatsApp. Long messages use copy/paste instead of an oversized link.
- Lazy image loading and click-created YouTube embeds. The five reel IDs come from the existing verified channel embeds. No fabricated reviews, discounts, prices or inventory.
- Analytics is off until approved production, valid IDs and independent opt-in. Search event records query length and result count, not raw text. Product views, search, add to enquiry, WhatsApp enquiry/contact/channel and marketplace clicks are not purchases.
- Amazon/Meesho links are blank and hidden until configured. Facebook currently uses the exact client-supplied shared-post link; update `brand.json` when the Page URL is provided.

See [PRODUCTS.md](PRODUCTS.md) for catalogue editing and [DEPLOYMENT.md](DEPLOYMENT.md) for approved launch.

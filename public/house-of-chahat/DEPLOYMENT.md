# House of Chahat — Cloudflare Pages and domain launch

## Status and safeguards

- Existing GitHub Pages preview: https://dhruvagg2000-svg.github.io/house-of-chahat/
- Intended production domain: https://houseofchahat.com/
- No DNS, registration, billing, hosting purchase, or third-party account settings are changed by this source update.
- GitHub project preview is noindex and only demonstrates a copyable enquiry message; real WhatsApp enquiries are enabled on the approved production build. GitHub Pages is not commercial business hosting.
- The production builder currently creates a non-indexable review build because client inventory approval is outstanding. Do not set `catalogueApproved` until the images, copy and actual product data are approved.

## Build modes

```sh
# Local preview
python3 scripts/build.py --emit-preview
# Root-domain review build (noindex, enquiry disabled until approved)
python3 scripts/build.py --mode production --out dist
# Launch-only build; fails if catalogue approval is absent
python3 scripts/build.py --mode production --out dist --require-approved
```

The build output contains only the static site, images, catalogue and generated product pages; no import tools, source photos or environment secrets. The static root-domain build uses no runtime backend or dependencies. Product pages use relative asset paths and the correct base URL for both deployment modes.

## Create Cloudflare Pages (after approval to deploy)

1. Sign in to the client's Cloudflare account. Open Workers & Pages, create a Pages project, connect GitHub and authorize only the intended repository.
2. Select the connected repo `dhruvagg2000-svg/dhruvagg2000-svg.github.io` (or the dedicated repo if created later), production branch `main`.
3. Use these settings:
   - Framework preset: None
   - Root directory: `public/house-of-chahat` (leave blank if the project has its own standalone repository)
   - Build command: `python3 scripts/build.py --mode production --out dist --require-approved`
   - Build output directory: `dist`
   - Python: 3.12+ (build uses standard library only)
4. For pre-launch staging, omit --require-approved and use the resulting .pages.dev preview; it remains non-indexable until approved. Test on desktop, tablet and mobile. Re-enable the fail-closed flag for launch.
5. For manual deployment instead of Git integration, build locally and upload the contents of dist/ as the Pages static site. Do not upload originals, scripts or the parent repository.

Official references:
- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://developers.cloudflare.com/pages/configuration/custom-domains/
- https://developers.cloudflare.com/pages/platform/limits/
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

## Connect houseofchahat.com (explicit owner approval required)

1. Confirm domain ownership and registrar access. Review and export existing DNS records first, especially MX, TXT/SPF, DKIM, DMARC and any other services. Do not replace them blindly.
2. Add houseofchahat.com as a Cloudflare zone on an appropriate plan (Free is sufficient for this static project within the documented limits). Cloudflare will present assigned nameservers; copy the actual assigned values from the dashboard.
3. Only after owner approval, update the registrar's nameservers to those assigned by Cloudflare. Allow DNS propagation. Preserve mail and existing service records.
4. In the Pages project choose Custom domains > Set up a custom domain, then enter houseofchahat.com. Follow Cloudflare's DNS instructions rather than guessing a project target.
5. Optionally attach www.houseofchahat.com and configure a permanent redirect to the chosen canonical apex domain. Avoid redirecting existing services inadvertently.
6. Wait for custom-domain and SSL status to become active. Test HTTPS at houseofchahat.com, product deep links, www redirect if configured, WhatsApp message URLs and mail/social buttons.
7. Once real production is active, submit https://houseofchahat.com/sitemap.xml in Google Search Console. The generated canonical URLs use the apex production domain. Do not submit GitHub's preview sitemap.

Cloudflare Pages supports up to 20,000 files per Free-plan site and 25 MiB per individual file (official Pages limits; verify at launch). Five thousand photos plus thumbnails and product pages often fit, but multiple views and legacy/unused files may exceed the cap. Run the build and count actual files before deploying. If needed, optimise assets and discuss storage choices with the owner; do not purchase paid storage or hosting without explicit approval.

## Analytics and privacy

Set only valid client IDs in brand.json > tracking: GA4 (G-...), Google site verification token, and Meta Pixel numeric ID. A configured analytics script loads only on approved production and after a visitor explicitly opts in. Decline or withdraw in the footer. Google verification is emitted as a meta tag only on approved production. The site stores only local cart/wishlist preferences; enquiry text is generated in the browser and sent only by the visitor through WhatsApp. Review final privacy/cookie policy and applicable rules with the client before enabling analytics.

Events: product_view, product_search, add_to_enquiry_cart, whatsapp_enquiry_click, whatsapp_contact_click, whatsapp_channel_click, marketplace_outbound_click. Clicks are not purchases. Validate events in GA DebugView / Meta Test Events after configuration. No tracking IDs are supplied by default.

## Final launch checklist

- [ ] Client approves names, SKUs, photography, hero/editorial imagery, catalogue categories, descriptions, material/availability where known, featured and new arrivals.
- [ ] Confirm shipping regions/charges/estimates, return/exchange policy, care guidance and official contact/brand identity. No unconfirmed promises.
- [ ] Confirm Facebook Page URL; optionally supply actual Amazon and Meesho storefront URLs.
- [ ] Review all product images and links; test enquiry including long cart, quantity changes and mobile drawer.
- [ ] Approve brand.json catalogueApproved and individual rows; remove unused reference inventory.
- [ ] Check brand logo source/favicons and high-res photography; confirm consent/privacy wording.
- [ ] Confirm registrar, domain and Cloudflare account access; obtain approval before DNS or billing changes.
- [ ] Configure optional tracking values, verify HTTPS/redirects, sitemap and search console.

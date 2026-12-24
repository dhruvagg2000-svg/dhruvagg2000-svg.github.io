# Product catalogue and bulk photo workflow

## Input organization

Keep source photographs outside the public site and outside Git. For example:

```text
client-photos/
  Earrings/
    Hoops/
      ER001-front.jpg
      ER001-side.jpg
  Rings/
    RG001.png
  Necklaces/
    NK001.jpg
metadata.csv
```

Use `product-import-template.csv` as the header. All paths in image_files are **relative to --images**. Separate multiple views of one product with a semicolon, and provide one row per product. Standard CSV quoting applies to commas. The example row is a template, not inventory; replace it with actual details.

| Field | Purpose |
| --- | --- |
| id | Stable ID (optional on import); auto generated from first image's relative path if missing |
| slug | Stable URL slug (optional); preserve when updating existing records |
| sku | Actual code if provided; otherwise deterministic unique HOC code, pending client approval |
| name | Required real product name; folder-only import uses filename as an unapproved working name |
| category, subcategory | Required category, optional subcategory; filter names from actual inventory |
| image_files | Required filename(s); semicolon-separated for multiple images |
| description, material, availability | Optional client-confirmed text, blank becomes null |
| featured, new_arrival, approved | true/false (default false); use approved only after review |
| tag, alt | Optional description badge and image alt text; fallback descriptive name |
 
The JSON preserves `id`, `slug`, `sku`, `name`, `category`, `subcategory`, `images[]` with src/thumbnail/alt/width/height, `description`, `material`, `availability`, `featured`, `newArrival`, `approved`, `tag`. No price field: the website displays Enquire for Price.

## Import commands

Install Pillow on your local computer (not required during production build):

```sh
python3 -m pip install -r requirements-import.txt
python3 scripts/import_products.py --images /path/client-photos --csv /path/metadata.csv --dry-run
python3 scripts/import_products.py --images /path/client-photos --csv /path/metadata.csv
# Folder-only reference import, one product per photo, unapproved:
python3 scripts/import_products.py --images /path/client-photos
# Update matching stable IDs explicitly; previous SKU/slug stays unless supplied:
python3 scripts/import_products.py --images /path/client-photos --csv /path/metadata.csv --update
```

Original photographs are copied without modification to the ignored local `originals/` directory (or `--originals /private/path`). Back them up outside Git as well. Do not commit the client source photograph archive. Processed photos go to `assets/products/<category>/<sku>/` with a content-hash suffix for cache-safe names. Full images are capped at 1600 pixels on the longest edge; thumbnails at 640. WebP quality values are 88 and 84, with EXIF orientation applied, incidental metadata stripped and no upscaling. Review fine jewellery details visually: if needed increase the full-resolution cap/quality, or replace the asset with the approved higher-resolution photo. Original files remain unchanged.

To optimise photos without creating records:

```sh
python3 scripts/optimize_images.py /path/client-photos --output /path/optimized
```

The importer validates missing images, unique case-insensitive IDs/SKUs/slugs, relative paths and booleans. It updates catalogue.json atomically only after successful validation. A failed image conversion may leave unused optimised files or archived originals; these are harmless and can be reviewed manually. Keep existing IDs and slugs to preserve wishlist/cart entries and SEO links. Review the JSON before committing.

## Publishing a catalogue update

1. Edit/import the approved data. Verify all entries; do not invent material, prices, reviews, availability or new-arrival status. Set featured and newArrival only when appropriate.
2. Regenerate GitHub preview pages using `python3 scripts/build.py --emit-preview`; regenerated products/, index.html, config.js, robots.txt and sitemap.xml are committed alongside the catalogue and approved optimised assets.
3. Run the regression tests and build locally. Confirm the product URL, image gallery/zoom, filters and paginated display.
4. Commit only updated assets, JSON, generated pages and any intentional code changes. Production Cloudflare build regenerates product pages automatically, filtering unapproved records.
5. Never manually edit components for individual products. Update the JSON or CSV instead.

At 5,000 photos, two WebP variants create approximately 10,000 images plus product pages. Check actual build file counts and total size; unused images should be reviewed and retired safely. Keep GitHub preview smaller if the project approaches storage/bandwidth limits. Production filesystem and image hosting are independent of GitHub Pages commercial restrictions.

#!/usr/bin/env python3
"""Build the static project for an origin-root production site or GitHub preview."""
import argparse, html, json, re, shutil, sys, tempfile
from pathlib import Path
from urllib.parse import urljoin
from xml.sax.saxutils import escape as xml
from catalogue import ROOT, data, validate_catalogue, validate_brand, save_json
E=lambda x:html.escape(str(x or ""),quote=True)
def script_json(value):
    return json.dumps(value,ensure_ascii=False,separators=(",",":")).replace("<","\\u003c").replace(">","\\u003e").replace("&","\\u0026")
def ld(obj): return '<script type="application/ld+json">'+script_json(obj)+'</script>'
def metadata(title,desc,canonical,image,mode,approved,brand,structured):
    seo=f'<meta name="description" content="{E(desc)}">\n<meta property="og:type" content="website">\n<meta property="og:title" content="{E(title)}">\n<meta property="og:description" content="{E(desc)}">\n<meta property="og:url" content="{E(canonical)}">\n<meta property="og:image" content="{E(image)}">\n<meta name="twitter:card" content="summary_large_image">\n<link rel="canonical" href="{E(canonical)}">\n<title>{E(title)}</title>\n'
    if mode=="preview" or not approved: seo+='<meta name="robots" content="noindex,nofollow">\n'
    if mode=="production" and approved and brand["tracking"].get("googleSiteVerification"):
        seo+=f'<meta name="google-site-verification" content="{E(brand["tracking"]["googleSiteVerification"])}">\n'
    if mode=="production" and approved: seo+=ld(structured)+"\n"
    return seo
def common_html(s,brand,mode,approved):
    # Replace any stale fallback branding via the same central configuration.
    links={"instagram":brand["instagram"],"facebook":brand["facebook"],"youtube":brand["youtube"],"channel":brand["whatsappChannel"],"whatsapp":"https://wa.me/"+brand["whatsappNumber"],"email":"mailto:"+brand["email"]}
    def switch(m):
        tag=m.group(0); typ=re.search(r'data-brand-link="([^"]+)"',tag)
        if not typ or typ[1] not in links:return tag
        return re.sub(r'href="[^"]*"',lambda _: 'href="'+E(links[typ[1]])+'"',tag,count=1)
    s=re.sub(r'<a\b[^>]*>',switch,s)
    s=re.sub(r'(<p data-brand-copy="([^"]+)">)[^<]*(</p>)',lambda m:m[1]+E(brand.get(m[2],""))+m[3],s)
    label="Website preview" if mode=="preview" else "Catalogue review"
    # An approved production build has no portfolio or review disclaimer.
    if mode=="production" and approved: s=re.sub(r'<span[^>]*data-mode-label[^>]*>[^<]*</span>','',s)
    else: s=re.sub(r'(<span[^>]*data-mode-label[^>]*>)[^<]*(</span>)',lambda m:m[1]+label+m[2],s)
    if not approved or mode=="preview":
        note=("Project preview: test the catalogue, wishlist and enquiry message. WhatsApp sending is disabled in this preview." if approved else "Catalogue review: product names, images and codes are working references. WhatsApp sending is disabled until the catalogue is approved.")
        s=s.replace('</header>','</header><div class="review-notice">'+E(note)+'</div>',1)
    return s
def render(root=ROOT, mode="preview", out=None):
    out=Path(out or root/"dist").resolve(); root=Path(root).resolve()
    if out==root or root.is_relative_to(out) or out==root/"assets" or out.is_relative_to(root/"assets"):raise ValueError("Choose a separate build output directory")
    b=validate_brand(data(root/"brand.json")); original=validate_catalogue(data(root/"catalogue.json"),root)
    # Unapproved reference products are never included in an approved production catalogue.
    approved=bool(b["catalogueApproved"] and any(p["approved"] for p in original))
    products=[p for p in original if p["approved"]] if mode=="production" and approved else original
    template=(root/"templates/home.html").read_text(encoding="utf-8")
    home_title="House of Chahat | Artificial Jewellery & Fashion Accessories"
    desc="Explore House of Chahat's artificial jewellery and fashion accessories. Discover earrings, rings, necklaces and more, and enquire for pricing and availability."
    canonical=b["productionUrl"]; og=urljoin(canonical,"assets/brandmark.webp")
    org={"@context":"https://schema.org","@type":"Organization","name":b["name"],"url":canonical,"logo":og,"email":b["email"],"telephone":"+"+b["whatsappNumber"],"sameAs":[b["instagram"],b["youtube"],b["whatsappChannel"]]}
    head=re.search(r'<head>.*?</head>',template,re.S).group()
    def with_meta(title,desc,canonical,image,structured):
        h=re.sub(r'<meta (?:name="description"|property="og:[^"]+")[^>]*>\s*','',head)
        h=re.sub(r'<title>.*?</title>\s*','',h,flags=re.S)
        return h.replace('</head>',metadata(title,desc,canonical,image,mode,approved,b,structured)+'</head>')
    home=common_html(template.replace(head,with_meta(home_title,desc,canonical,og,org)),b,mode,approved)
    header=re.search(r'<body>.*?<main id="home">',home,re.S).group().removesuffix('<main id="home">')
    footer=re.search(r'<footer class="footer">.*?</body>\s*</html>',home,re.S).group()
    with tempfile.TemporaryDirectory(prefix="hoc-build-") as tmp:
        stage=Path(tmp)/"site";stage.mkdir()
        for filename in ("style.css","app.js","model.js"):shutil.copy2(root/filename,stage/filename)
        shutil.copytree(root/"assets",stage/"assets")
        save_json(stage/"catalogue.json",products)
        config=dict(b);config["mode"]=mode;config["catalogueApproved"]=approved
        (stage/"config.js").write_text("window.HOC_CONFIG = "+script_json(config)+";\n",encoding="utf-8")
        (stage/"index.html").write_text(home,encoding="utf-8")
        for p in products:
            link=urljoin(canonical,"products/"+p["slug"]+"/"); image=urljoin(canonical,p["images"][0]["src"])
            pd=p.get("description") or f"Discover {p['name']} from House of Chahat. Enquire for pricing and availability."
            product={"@context":"https://schema.org","@type":"Product","name":p["name"],"image":[urljoin(canonical,a["src"]) for a in p["images"]],"sku":p["sku"],"category":p["category"],"brand":{"@type":"Brand","name":b["name"]},"url":link}
            if p.get("description"):product["description"]=p["description"]
            if p.get("material"):product["material"]=p["material"]
            # No Offer/price, ratings, reviews or invented inventory.
            h=with_meta(p["name"]+" | House of Chahat",pd[:300],link,image,product)
            h=h.replace("<head>","<head>\n<base href=\"../../\">")
            # Relative base serves both /house-of-chahat/ and the production domain root.
            a=p["images"][0]
            detail=f'''<main id="productDetail" class="detail-page" data-product-id="{E(p["id"])}">
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="./">Home</a><span>›</span><a href="./?category={E(__import__("urllib.parse",fromlist=["quote"]).quote(p["category"]))}#catalogue">{E(p["category"])}</a><span>›</span><span>{E(p["name"])}</span></nav>
<div class="detail-grid"><div id="detailGallery"><img class="detail-photo" src="{E(a["src"])}" alt="{E(a["alt"])}" decoding="async" fetchpriority="high"></div><div class="detail-copy">
<p class="eyebrow">{E(p["category"])} · {E(p["sku"])}</p><h1>{E(p["name"])}</h1><p>{E(pd)}</p><p class="price-text">Enquire for Price</p>
{('<p><strong>Material: </strong>'+E(p["material"])+'</p>') if p.get("material") else ""}
{('<p><strong>Availability: </strong>'+E(p["availability"])+'</p>') if p.get("availability") else "<p>Confirm availability with our team.</p>"}
<button class="btn btn-dark" data-get-price="{E(p["id"])}">Get Price on WhatsApp <span class="icon" data-icon="whatsapp"></span></button>
<button class="btn btn-outline" data-add="{E(p["id"])}">Add to enquiry cart +</button>
<button class="btn btn-outline" id="detailWish" aria-pressed="false" data-wish="{E(p["id"])}">Save to wishlist</button>
<p class="detail-note">No online payments. Request pricing and availability directly from House of Chahat.</p>
<a class="text-link" href="./#catalogue">← Continue exploring</a></div></div></main>'''
            folder=stage/"products"/p["slug"];folder.mkdir(parents=True)
            (folder/"index.html").write_text('<!DOCTYPE html>\n<html lang="en-IN">\n'+h+"\n"+header.replace('href="#collections">Skip to collections','href="products/'+E(p["slug"])+'/#productDetail">Skip to product',1)+detail+footer,encoding="utf-8")
        if mode=="production" and approved:
            urls=[canonical]+[urljoin(canonical,"products/"+p["slug"]+"/") for p in products]
            robots="User-agent: *\nAllow: /\nSitemap: "+urljoin(canonical,"sitemap.xml")+"\n"
        else:
            urls=[]; robots="User-agent: *\nDisallow: /\n"
        sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join("  <url><loc>"+xml(u)+"</loc></url>\n" for u in urls)+'</urlset>\n'
        (stage/"robots.txt").write_text(robots,encoding="utf-8");(stage/"sitemap.xml").write_text(sitemap,encoding="utf-8")
        (stage/"_headers").write_text("/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n/assets/*\n  Cache-Control: public, max-age=604800\n/catalogue.json\n  Cache-Control: public, max-age=300\n",encoding="utf-8")
        # A real 404 instead of silently treating unknown product URLs as valid.
        (stage/"404.html").write_text('<!doctype html><html lang="en"><meta charset="utf-8"><title>Page not found | House of Chahat</title><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><body><main><h1>That page could not be found.</h1><p><a href="'+E(b["productionUrl"] if mode=="production" else b["previewUrl"])+'">Back to House of Chahat</a></p></main></body></html>',encoding="utf-8")
        if out.exists():
            if not (out/"config.js").is_file() or not (out/"catalogue.json").is_file():raise ValueError("Refusing to replace a directory that is not a House of Chahat build")
            shutil.rmtree(out)
        out.parent.mkdir(parents=True,exist_ok=True);shutil.copytree(stage,out)
        files=[f for f in out.rglob("*") if f.is_file()]
        if mode=="production" and (len(files)>20000 or any(f.stat().st_size>25*1024*1024 for f in files)):
            print("WARNING: Build exceeds current Cloudflare Pages Free-plan file limits. Review before deployment.",file=sys.stderr)
    return products,approved
def emit_preview(root=ROOT):
    """Publish only generated preview files within the existing static project folder."""
    root=Path(root); out=root/"dist-preview"
    products,approved=render(root,"preview",out)
    for f in ("index.html","config.js","robots.txt","sitemap.xml","404.html"):
        shutil.copy2(out/f,root/f)
    dst=root/"products"
    if dst.exists():shutil.rmtree(dst)
    if (out/"products").exists():shutil.copytree(out/"products",dst)
    shutil.rmtree(out)
    return products
if __name__=="__main__":
    ap=argparse.ArgumentParser();ap.add_argument("--mode",choices=["preview","production"],default="production");ap.add_argument("--out",type=Path,default=ROOT/"dist");ap.add_argument("--emit-preview",action="store_true");ap.add_argument("--require-approved",action="store_true",help="Fail rather than produce a non-indexable review build")
    args=ap.parse_args()
    try:
        if args.emit_preview: print(f"Generated GitHub preview: {len(emit_preview())} products")
        else:
            if args.require_approved:
                b=data(ROOT/"brand.json");p=data(ROOT/"catalogue.json")
                if not b.get("catalogueApproved") or not any(x.get("approved") for x in p):raise ValueError("Catalogue approval required before launch")
            p,ok=render(mode=args.mode,out=args.out);print(f"Built {args.mode}: {len(p)} products; approved={ok}; output={args.out}")
    except (ValueError,OSError) as ex:sys.exit(str(ex))

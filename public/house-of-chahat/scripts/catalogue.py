"""Shared validation for the static catalogue. No external dependency."""
import json, re
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
ID = re.compile(r"^[a-zA-Z0-9][a-zA-Z0-9_-]{0,79}$")
SLUG = re.compile(r"^[a-z0-9][a-z0-9-]{0,119}$")
SKU = re.compile(r"^[A-Z0-9][A-Z0-9_-]{0,79}$")
def slugify(text):
    import unicodedata
    ascii_text=unicodedata.normalize("NFKD",str(text)).encode("ascii","ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+","-",ascii_text).strip("-")[:100]
def data(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))
def save_json(path,value):
    path=Path(path); path.parent.mkdir(parents=True,exist_ok=True)
    temp=path.with_suffix(path.suffix+".tmp")
    temp.write_text(json.dumps(value,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    temp.replace(path)
def valid_image(root,value):
    if not isinstance(value,str) or not value.startswith("assets/") or "\\" in value or "?" in value or "#" in value:
        return False
    file=(root/value).resolve()
    return file.is_relative_to((root/"assets").resolve()) and file.is_file() and file.suffix.lower() in {".webp",".jpg",".jpeg",".png",".avif"}
def validate_catalogue(products,root=ROOT):
    if not isinstance(products,list): raise ValueError("Catalogue must be an array")
    errors=[]; ids=set(); skus=set(); slugs=set()
    for i,p in enumerate(products,1):
        label=f"row {i}"
        if not isinstance(p,dict): errors.append(f"{label}: not an object"); continue
        for field,pattern,seen in [("id",ID,ids),("sku",SKU,skus),("slug",SLUG,slugs)]:
            v=p.get(field)
            if not isinstance(v,str) or not pattern.fullmatch(v): errors.append(f"{label}: invalid {field}")
            elif v.casefold() in seen: errors.append(f"{label}: duplicate {field} {v}")
            else: seen.add(v.casefold())
        for field in ("name","category","subcategory"):
            if not isinstance(p.get(field),str) or not p[field].strip() or len(p[field])>200: errors.append(f"{label}: invalid {field}")
        for field in ("description","material","availability","tag"):
            if p.get(field) is not None and not isinstance(p[field],str): errors.append(f"{label}: {field} must be text or null")
        for field in ("featured","newArrival","approved"):
            if not isinstance(p.get(field),bool): errors.append(f"{label}: {field} must be boolean")
        if "price" in p: errors.append(f"{label}: no price field; use Enquire for Price")
        if not isinstance(p.get("images"),list) or not p["images"]: errors.append(f"{label}: missing images"); continue
        for j,im in enumerate(p["images"],1):
            if not isinstance(im,dict): errors.append(f"{label}: image {j} must be an object"); continue
            for field in ("src","thumbnail"):
                if not valid_image(root,im.get(field)): errors.append(f"{label}: missing or unsafe {field}: {im.get(field)}")
            if not isinstance(im.get("alt"),str) or not im["alt"].strip(): errors.append(f"{label}: image {j} needs alt text")
            for field in ("width","height"):
                if im.get(field) is not None and (type(im[field]) is not int or im[field]<=0): errors.append(f"{label}: invalid image {field}")
    if errors: raise ValueError("Catalogue validation failed:\n"+"\n".join(errors[:100]))
    return products
def validate_brand(b):
    for field in ("productionUrl","previewUrl","instagram","facebook","youtube","whatsappChannel"):
        u=urlsplit(b.get(field,""))
        if u.scheme!="https" or not u.netloc or u.username or u.password: raise ValueError(f"Invalid HTTPS URL: {field}")
    if not b["productionUrl"].endswith("/") or not b["previewUrl"].endswith("/"): raise ValueError("Base URLs must end in /")
    if not re.fullmatch(r"\d{10,15}",b["whatsappNumber"]): raise ValueError("Invalid WhatsApp number")
    if not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+",b["email"]): raise ValueError("Invalid business email")
    if type(b.get("catalogueApproved")) is not bool: raise ValueError("catalogueApproved must be boolean")
    for key,allowed in {"amazon":("amazon.in","amazon.com"),"meesho":("meesho.com",)}.items():
        value=b.get("marketplaces",{}).get(key,"")
        if value:
            u=urlsplit(value); host=u.hostname or ""
            if u.scheme!="https" or not any(host==d or host.endswith("."+d) for d in allowed): raise ValueError(f"Invalid {key} storefront URL")
    t=b.get("tracking",{})
    if t.get("ga4") and not re.fullmatch(r"G-[A-Z0-9]+",t["ga4"]): raise ValueError("Invalid GA4 ID")
    if t.get("metaPixel") and not re.fullmatch(r"\d{6,25}",t["metaPixel"]): raise ValueError("Invalid Meta Pixel ID")
    return b

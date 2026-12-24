#!/usr/bin/env python3
"""Bulk product import. CSV supports multiple image files per row; folder-only mode
creates unapproved working references. Existing catalogue is atomically updated after validation.
"""
import argparse, csv, hashlib, sys
from pathlib import Path
from catalogue import ROOT, data, save_json, slugify, validate_catalogue, ID, SKU, SLUG
from optimize_images import EXT, optimize, keep_original
def boolean(value,field,default=False):
    s=str(value or "").strip().casefold()
    if not s:return default
    if s in {"true","yes","1"}:return True
    if s in {"false","no","0"}:return False
    raise ValueError(f"{field}: expected true or false")
def text(row,key):return str(row.get(key) or "").strip()
def safe_file(root,item):
    if not item or Path(item).is_absolute():raise ValueError(f"Image must be relative to folder: {item}")
    p=(root/item).resolve()
    if not p.is_relative_to(root) or not p.is_file() or p.suffix.lower() not in EXT:raise ValueError(f"Missing or unsafe image: {item}")
    return p
def folder_rows(root):
    for p in sorted(root.rglob("*")):
        if not p.is_file() or p.suffix.lower() not in EXT:continue
        rel=p.relative_to(root)
        yield {"name":p.stem.replace("_"," ").replace("-"," ").strip(),"category":rel.parts[0] if len(rel.parts)>1 else "Uncategorised","subcategory":rel.parts[1] if len(rel.parts)>2 else "Uncategorised","image_files":rel.as_posix(),"approved":"false"}
def plan(root,rows,old,update=False):
    known={p["id"]:p for p in old};idset=set();skuset=set();slugset=set();result=[]
    for i,row in enumerate(rows,1):
        try:
            paths=[safe_file(root,p.strip()) for p in text(row,"image_files").split(";") if p.strip()]
            if not paths:raise ValueError("No image_files")
            # Stable IDs/SKUs are based on the first relative path, not the product name.
            identity=hashlib.sha256(paths[0].relative_to(root).as_posix().casefold().encode()).hexdigest()[:12]
            pid=text(row,"id") or "hoc-"+identity
            prev=known.get(pid)
            if prev and not update:raise ValueError(f"ID {pid} already exists; use --update to replace that record")
            name=text(row,"name");cat=text(row,"category");sub=text(row,"subcategory") or "Uncategorised"
            if not name or not cat:raise ValueError("name and category required")
            sku=(text(row,"sku") or (prev or {}).get("sku") or "HOC-"+identity.upper()).upper()
            slug=text(row,"slug") or (prev or {}).get("slug") or ((slugify(name) or "product")+"-"+identity[:8])
            for val,pattern,seen,key in ((pid,ID,idset,"id"),(sku,SKU,skuset,"SKU"),(slug,SLUG,slugset,"slug")):
                if not pattern.fullmatch(val) or val.casefold() in seen:raise ValueError(f"Invalid or duplicate {key}: {val}")
                seen.add(val.casefold())
            for q in old:
                if q["id"]!=pid and any([q["id"].casefold()==pid.casefold(),q["sku"].casefold()==sku.casefold(),q["slug"].casefold()==slug.casefold()]):raise ValueError("ID, SKU or slug collides with existing catalogue")
            p={"id":pid,"slug":slug,"name":name,"sku":sku,"category":cat,"subcategory":sub,"images":[],"description":text(row,"description") or None,"material":text(row,"material") or None,"availability":text(row,"availability") or None,"featured":boolean(row.get("featured"),"featured"),"newArrival":boolean(row.get("new_arrival"),"new_arrival"),"approved":boolean(row.get("approved"),"approved"),"tag":text(row,"tag") or None}
            # If approved=true, a responsible editor has explicitly asserted approval.
            # Empty material/availability remain unknown instead of guessing.
            result.append((p,paths,text(row,"alt") or name))
        except (ValueError,OSError) as ex:raise ValueError(f"CSV/folder row {i}: {ex}") from ex
    return result
def run(root,images,csv_file=None,update=False,dry_run=False,originals=None):
    root=Path(root).resolve();images=Path(images).resolve()
    if not images.is_dir():raise ValueError("Image input folder does not exist")
    originals=Path(originals or root/"originals").resolve()
    if originals==images or originals.is_relative_to(images) or originals.is_relative_to(root/"assets"):raise ValueError("Keep originals outside the input and assets folders")
    old=validate_catalogue(data(root/"catalogue.json"),root)
    if csv_file:
        with Path(csv_file).open(newline="",encoding="utf-8-sig") as f:
            reader=csv.DictReader(f);needed={"name","category","image_files"}
            if not needed.issubset(reader.fieldnames or []):raise ValueError("CSV missing name, category or image_files")
            rows=list(reader)
    else:rows=list(folder_rows(images))
    if not rows:raise ValueError("No import rows found")
    items=plan(images,rows,old,update)
    print(f"Validated {len(items)} import rows and {sum(len(paths) for _,paths,_ in items)} photos.")
    if dry_run:
        for p,paths,_ in items[:10]: print(p["sku"],p["name"],len(paths),"images","approved:",p["approved"])
        return old
    replacement={p["id"]:p for p,_,_ in items};merged=[p for p in old if p["id"] not in replacement]
    for i,(p,paths,alt) in enumerate(items,1):
        for j,path in enumerate(paths,1):
            keep_original(path,images,originals)
            p["images"].append(optimize(path,root,p["category"],p["sku"],j,alt+ (f" — view {j}" if len(paths)>1 else "")))
        merged.append(p);print(f"{i}/{len(items)} {p['sku']} {p['name']}")
    validate_catalogue(merged,root);save_json(root/"catalogue.json",merged);print(f"Saved {len(merged)} product records. Regenerate preview before committing.")
    return merged
if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("--images",type=Path,required=True);p.add_argument("--csv",type=Path);p.add_argument("--update",action="store_true");p.add_argument("--dry-run",action="store_true");p.add_argument("--originals",type=Path);a=p.parse_args()
    try:run(ROOT,a.images,a.csv,a.update,a.dry_run,a.originals)
    except (ValueError,OSError) as ex:sys.exit(str(ex))

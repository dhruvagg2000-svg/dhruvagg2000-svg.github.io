#!/usr/bin/env python3
"""Optimise supplied photos to high-detail WebP plus thumbnails, without upscaling.
Original photos are never modified. Requires Pillow (requirements-import.txt).
"""
import argparse, hashlib, shutil
from pathlib import Path
from PIL import Image, ImageOps
from catalogue import ROOT, slugify
EXT={".jpg",".jpeg",".png",".webp",".tif",".tiff",".bmp",".avif"}
def digest(path):
    with Path(path).open("rb") as f: return hashlib.file_digest(f,"sha256").hexdigest()
def optimize(source,root,category,sku,index=1,alt="Jewellery product"):
    source=Path(source); root=Path(root); h=digest(source)[:12]
    sub=Path("assets")/"products"/(slugify(category) or "misc")/sku.lower()
    stem=f"{index:02d}-{h}"
    big=sub/f"{stem}.webp"; small=sub/f"{stem}-thumb.webp"
    (root/sub).mkdir(parents=True,exist_ok=True)
    try:
        with Image.open(source) as original:
            im=ImageOps.exif_transpose(original)
            if im.mode not in ("RGB","RGBA"):im=im.convert("RGBA" if "transparency" in im.info else "RGB")
            # Preserve embedded ICC profile where present and strip EXIF/private metadata.
            icc=im.info.get("icc_profile")
            opts={"icc_profile":icc} if icc else {}
            full=im.copy();full.thumbnail((1600,1600),Image.Resampling.LANCZOS)
            full.save(root/big,"WEBP",quality=88,method=6,**opts)
            thumb=im.copy();thumb.thumbnail((640,640),Image.Resampling.LANCZOS)
            thumb.save(root/small,"WEBP",quality=84,method=6,**opts)
            width,height=full.size
    except Exception as ex:raise ValueError(f"Cannot optimise {source.name}: {ex}") from ex
    return {"src":big.as_posix(),"thumbnail":small.as_posix(),"alt":alt,"width":width,"height":height}
def keep_original(source,image_root,originals_dir):
    rel=source.relative_to(image_root);target=originals_dir/rel
    target.parent.mkdir(parents=True,exist_ok=True)
    if target.exists() and digest(source)!=digest(target):
        target=target.with_name(target.stem+"-"+digest(source)[:12]+target.suffix)
    if not target.exists():shutil.copy2(source,target)
def main():
    ap=argparse.ArgumentParser();ap.add_argument("input",type=Path);ap.add_argument("--output",type=Path,required=True,help="Separate folder for optimised WebP files");a=ap.parse_args()
    if not a.input.is_dir():ap.error("Input must be an image directory.")
    source=a.input.resolve();dest=a.output.resolve()
    if source==dest or dest.is_relative_to(source) or source.is_relative_to(dest):ap.error("Keep input and output folders separate.")
    files=sorted(p for p in source.rglob("*") if p.is_file() and p.suffix.lower() in EXT)
    for i,p in enumerate(files,1):
        rel=p.relative_to(source)
        result=optimize(p,dest,rel.parts[0] if len(rel.parts)>1 else "Uncategorised","IMG-"+digest(p)[:12].upper(),alt=p.stem.replace("_"," "))
        print(f"{i}/{len(files)} {rel} -> {result['src']}")
if __name__=="__main__":main()

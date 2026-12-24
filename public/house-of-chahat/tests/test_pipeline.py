import contextlib, copy, io, json, shutil, sys, tempfile, unittest
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit, unquote
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"scripts"))
from catalogue import ROOT, data, validate_catalogue, save_json
from build import render
from import_products import run
class Parser(HTMLParser):
    def __init__(self):super().__init__();self.ids=[];self.urls=[];self.base=None;self.meta={}
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if "id" in a:self.ids.append(a["id"])
        if tag=="base":self.base=a.get("href")
        if tag in {"img","script","link","a"}:
            v=a.get("src") or a.get("href")
            if v:self.urls.append(v)
        if tag=="meta" and "name" in a:self.meta[a["name"]]=a.get("content")
def verify_pages(target,expected,mode,approved):
    files=[target/"index.html"]+list((target/"products").glob("*/index.html"))
    assert len(files)==expected+1
    for f in files:
        p=Parser();p.feed(f.read_text())
        assert len(p.ids)==len(set(p.ids)),f"duplicate IDs: {f}"
        if mode=="preview" or not approved:assert p.meta.get("robots")=="noindex,nofollow"
        else:assert "robots" not in p.meta
        address="https://example.invalid/"+f.relative_to(target).as_posix()
        base=urljoin(address,p.base or "")
        for v in p.urls:
            u=urlsplit(urljoin(base,v))
            if u.netloc=="example.invalid":
                path=target/unquote(u.path.lstrip("/"))
                if path.is_dir():path=path/"index.html"
                assert path.is_file(),f"Broken URL {v} from {f}: {path}"
class Pipeline(unittest.TestCase):
    def fixture(self,folder):
        dest=Path(folder)/"source";dest.mkdir()
        for n in ("brand.json","catalogue.json","style.css","app.js","model.js"):shutil.copy2(ROOT/n,dest/n)
        for n in ("assets","templates"):shutil.copytree(ROOT/n,dest/n)
        return dest
    def test_validation_errors(self):
        p=data(ROOT/"catalogue.json")
        with self.assertRaisesRegex(ValueError,"duplicate id"):validate_catalogue(p+[copy.deepcopy(p[0])])
        bad=copy.deepcopy(p);bad[0]["images"][0]["src"]="assets/missing.jpg"
        with self.assertRaisesRegex(ValueError,"missing or unsafe"):validate_catalogue(bad)
    def test_preview_and_review_builds(self):
        with tempfile.TemporaryDirectory() as tmp:
            for mode in ("preview","production"):
                out=Path(tmp)/mode;products,approved=render(ROOT,mode,out);self.assertFalse(approved)
                verify_pages(out,len(products),mode,approved)
                self.assertIn("Disallow: /",(out/"robots.txt").read_text());self.assertNotIn("<loc>",(out/"sitemap.xml").read_text())
                self.assertIn('"catalogueApproved":false',(out/"config.js").read_text())
    def test_approved_production(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=self.fixture(tmp);b=data(root/"brand.json");b["catalogueApproved"]=True;save_json(root/"brand.json",b)
            p=data(root/"catalogue.json");p[0]["approved"]=True;p[0]["newArrival"]=True;save_json(root/"catalogue.json",p)
            out=Path(tmp)/"out";items,ok=render(root,"production",out);self.assertTrue(ok);self.assertEqual(len(items),1)
            verify_pages(out,1,"production",True)
            self.assertIn("https://houseofchahat.com/products/the-statement-stack/",(out/"sitemap.xml").read_text())
            page=(out/"products/the-statement-stack/index.html").read_text();self.assertIn('"@type":"Product"',page);self.assertNotIn('"offers"',page);self.assertNotIn("Catalogue review:",page)
    def test_bulk_csv_and_originals(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=self.fixture(tmp);incoming=Path(tmp)/"incoming";(incoming/"Rings").mkdir(parents=True)
            shutil.copy2(ROOT/"assets/ring-stack.webp",incoming/"Rings/a.webp");shutil.copy2(ROOT/"assets/solitaire.webp",incoming/"Rings/b.webp")
            csv=Path(tmp)/"metadata.csv";csv.write_text('name,category,subcategory,image_files,approved,featured,new_arrival\nTest fixture,Rings,Stack,Rings/a.webp;Rings/b.webp,false,true,false\n')
            with contextlib.redirect_stdout(io.StringIO()):p=run(root,incoming,csv)
            self.assertEqual(len(p),17);self.assertEqual(len(p[-1]["images"]),2);self.assertTrue(p[-1]["sku"].startswith("HOC-"))
            self.assertTrue((root/"originals/Rings/a.webp").is_file())
            self.assertTrue((root/p[-1]["images"][0]["thumbnail"]).is_file())
            with self.assertRaisesRegex(ValueError,"already exists"):run(root,incoming,csv)
            with contextlib.redirect_stdout(io.StringIO()):updated=run(root,incoming,csv,update=True)
            self.assertEqual(len(updated),17)
    def test_folder_import_dry_run(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=self.fixture(tmp);incoming=Path(tmp)/"images";incoming.mkdir();shutil.copy2(ROOT/"assets/rose-drops.webp",incoming/"photo.webp")
            with contextlib.redirect_stdout(io.StringIO()):p=run(root,incoming,dry_run=True)
            self.assertEqual(len(p),16);self.assertFalse((root/"originals").exists())
if __name__=="__main__":unittest.main(verbosity=2)

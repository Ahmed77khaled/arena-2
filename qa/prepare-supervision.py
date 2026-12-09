from pathlib import Path
from PIL import Image, ImageOps, ImageChops
import hashlib, json
root=Path('candidate')
out=root/'src/slides/01-opening/portraits'
out.mkdir(parents=True,exist_ok=True)
mapping=[('IMG-20261209-WA0064.jpg','lamiaa-menshawy.webp','Dr. Lamiaa Menshawy'),('IMG-20261209-WA0060.jpg','aml-yasser.webp','Eng. Aml Yasser')]
report=[]
for src,dst,name in mapping:
    p=Path('intake')/src
    with Image.open(p) as im:
        assert im.format=='JPEG'
        im.load()
        icc=im.info.get('icc_profile')
        oriented=ImageOps.exif_transpose(im).convert('RGB')
        # A new pixel buffer strips source EXIF/XMP while retaining the color profile if present.
        clean=Image.frombytes('RGB',oriented.size,oriented.tobytes())
        kw={'icc_profile':icc} if icc else {}
        clean.save(out/dst,format='WEBP',lossless=True,method=6,quality=100,**kw)
        with Image.open(out/dst) as decoded:
            decoded.load()
            assert decoded.format=='WEBP' and decoded.size==clean.size
            assert ImageChops.difference(clean,decoded.convert('RGB')).getbbox() is None
            assert not decoded.getexif() and not decoded.info.get('xmp')
            if icc: assert decoded.info.get('icc_profile')==icc
        report.append(dict(source=src,file=dst,name=name,width=clean.width,height=clean.height,source_bytes=p.stat().st_size,webp_bytes=(out/dst).stat().st_size,sha256=hashlib.sha256((out/dst).read_bytes()).hexdigest(),pixel_exact=True,icc_preserved=bool(icc)))
Path('evidence').mkdir(exist_ok=True)
Path('evidence/portrait-report.json').write_text(json.dumps(report,indent=2))
print(json.dumps(report,indent=2))
def change(path,old,new):
    p=root/path
    s=p.read_text()
    assert s.count(old)==1,(path,old,s.count(old))
    p.write_text(s.replace(old,new))
bridge='src/slides/01-opening/SupervisionBridge.tsx'
change(bridge,'{ name: "Dr. [Name]", role: "Project Supervisor", color: "gold" },','{ name: "Dr. Lamiaa Menshawy", role: "Project Supervisor", color: "gold", portrait: new URL("./portraits/lamiaa-menshawy.webp", import.meta.url).href },')
change(bridge,'{ name: "Eng. [Name]", role: "Teaching Assistant", color: "cyan" }','{ name: "Eng. Aml Yasser", role: "Teaching Assistant", color: "cyan", portrait: new URL("./portraits/aml-yasser.webp", import.meta.url).href }')
change(bridge,'// Source points:', '''// Decode during the opening, before the supervision bridge is mounted.
export function preloadSupervisionPortraits() {
  for (const person of supervisors) {
    if (!person.portrait) continue;
    const image = new Image();
    image.src = person.portrait;
    void image.decode().catch(() => {});
  }
}
// Source points:''')
change(bridge,'<img src={person.portrait} alt="" draggable={false} />','<img src={person.portrait} alt="" draggable={false} loading="eager" decoding="async" />')
change('src/scene.tsx','{ SupervisionBridge, measureTeamTargets, type TeamTarget }','{ SupervisionBridge, measureTeamTargets, preloadSupervisionPortraits, type TeamTarget }')
change('src/scene.tsx','  const supervisionLock = useRef(false);','  useEffect(() => { preloadSupervisionPortraits(); }, []);\n  const supervisionLock = useRef(false);')
p=root/'qa/test-supervision.cjs'
with p.open('a') as f:
    f.write("""
test('Confirmed supervisor portrait mapping and opening preload',()=>{
 const bridge=read('slides/01-opening/SupervisionBridge.tsx');
 assert.ok(bridge.includes('name: "Dr. Lamiaa Menshawy", role: "Project Supervisor", color: "gold", portrait: new URL("./portraits/lamiaa-menshawy.webp"'));
 assert.ok(bridge.includes('name: "Eng. Aml Yasser", role: "Teaching Assistant", color: "cyan", portrait: new URL("./portraits/aml-yasser.webp"'));
 assert.ok(read('scene.tsx').includes('useEffect(() => { preloadSupervisionPortraits(); }, []);'));
 for (const file of ['lamiaa-menshawy.webp','aml-yasser.webp']){
   const bytes=readFileSync(join(__dirname,'..','src','slides','01-opening','portraits',file));
   assert.equal(bytes.subarray(0,4).toString(),'RIFF');
   assert.equal(bytes.subarray(8,12).toString(),'WEBP');
 }
});
""")

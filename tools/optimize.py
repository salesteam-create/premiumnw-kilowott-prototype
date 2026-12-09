"""Turn the raw images pulled from premiumnw.com into small responsive WebP files.
Usage: python tools/optimize.py <raw dir> <out dir> [name,name,...]  (names: only redo those, keep the rest of the manifest)
Writes <name>-<w>.webp for each width and manifest.json ({name: {w, h, widths}}) for build.mjs."""
import json, os, sys
from PIL import Image

RAW, OUT = sys.argv[1], sys.argv[2]
WIDTHS = [480, 960, 1600]

# name -> (source file fragment, crop box as fractions or None)
PICK = {
    # landscaping
    'land-bed-tall': '8ffc291ee293', 'land-curb': '047ebb9a7082', 'land-planting': '6dac94e8019a',
    'land-fence': 'premium-fences', 'land-backyard': 'before1', 'land-lawn-house': '751dbaa21b38', 'land-irrigation': '186fde037553',
    'land-gardener': 'db209d273820', 'land-mow': '1d816e388f23',
    # tree
    'tree-arborist': '626286db8563488fefa9162528f692d4c4336e74-1-1', 'tree-pruning': 'compressed2', 'tree-stump': 'compressed3',
    'tree-fallen': 'compressed-1', 'tree-logs': 'Screenshot-2026-07-17-125655', 'tree-clearing': '7c9b2275ae14',
    # plumbing
    'plumb-trap': 'compressed4', 'plumb-hero': 'Plumbing-Services', 'plumb-basement': 'compressed7',
    'plumb-wall': 'c3eccf45f99a', 'plumb-pipes': 'compressed5', 'plumb-white': 'compressed6',
    'plumb-engineer': 'young-engineer-adjusting', 'plumb-tech': 'low-angle-man-working',
    # water heaters
    'wh-tankless-install': 'f712b', 'wh-tankless': 'f5799', 'wh-tank-wall': 'Frame-1984078580', 'wh-plumber-a': 'Frame-46',
    'wh-plumber-b': 'Frame-49', 'wh-flange': 'repair-maintenance-storage', 'wh-repair': 'person-working-water-heater',
    'wh-install': 'man-installs-heating', 'wh-brand': 'water-heater-pros1',
    # construction
    'build-framing': 'd5ec05e858ee76c615fd046a6e64f2b92c42c521.jpg', 'build-bath': 'bd07ca3ef1ac', 'build-bath-2': 'Screenshot-2026-07-17-125746',
    'build-deck': '96b982be5a6a', 'build-door': 'c4bec035c050', 'build-paint': '092cfbb95936', 'build-room': '58c014552ce8',
    # mascot (transparent)
    'mascot-think': 'new-blocks-1', 'mascot-peek': 'new-blocks-2', 'mascot-thumbs': 'new-blocks-3', 'mascot-present': 'new-blocks-4',
}

os.makedirs(OUT, exist_ok=True)
files = os.listdir(RAW)
ONLY = sys.argv[3].split(',') if len(sys.argv) > 3 else None
MAN = os.path.join(OUT, 'manifest.json')
man = json.load(open(MAN)) if ONLY and os.path.exists(MAN) else {}
for name, frag in PICK.items():
    if ONLY and name not in ONLY: continue
    src = next((f for f in files if frag in f), None)
    if not src:
        print('MISSING', name, frag); continue
    im = Image.open(os.path.join(RAW, src))
    alpha = im.mode in ('RGBA', 'LA', 'P') and ('transparency' in im.info or im.mode in ('RGBA', 'LA'))
    im = im.convert('RGBA' if alpha else 'RGB')
    if alpha:  # trim empty margins so mascots sit tight against layout edges
        bbox = im.getbbox()
        if bbox: im = im.crop(bbox)
    widths = [w for w in WIDTHS if w < im.width] + [min(im.width, WIDTHS[-1])]
    widths = sorted(set(widths))
    for w in widths:
        h = round(im.height * w / im.width)
        im.resize((w, h), Image.LANCZOS).save(os.path.join(OUT, f'{name}-{w}.webp'), 'WEBP', quality=78 if not alpha else 85, method=6)
    man[name] = {'w': im.width, 'h': im.height, 'widths': widths, 'alpha': alpha}

# logos: original PNG, a white version for dark backgrounds, and the mark
logo = Image.open(os.path.join(RAW, next(f for f in files if 'PNW_logo-bw' in f))).convert('RGBA')
logo.save(os.path.join(OUT, 'logo.png'))
r, g, b, a = logo.split()
white = Image.merge('RGBA', (r.point(lambda _: 255), g.point(lambda _: 255), b.point(lambda _: 255), a))
white.save(os.path.join(OUT, 'logo-white.png'))
mark = Image.open(os.path.join(RAW, next(f for f in files if 'cropped-Favicon' in f))).convert('RGBA')
mark.resize((192, 192), Image.LANCZOS).save(os.path.join(OUT, 'mark-192.png'))
mark.resize((32, 32), Image.LANCZOS).save(os.path.join(OUT, 'favicon-32.png'))
man['logo'] = {'w': logo.width, 'h': logo.height}

json.dump(man, open(os.path.join(OUT, 'manifest.json'), 'w'), indent=1)
total = sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT))
print(f'{len(man)} assets, {total/1024/1024:.2f} MB total in {OUT}')

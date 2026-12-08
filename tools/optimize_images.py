"""Produce web-sized images; originals remain available for future edits."""
from pathlib import Path
import json
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
manifest = {}
report = []
for source in sorted((ROOT / 'assets').rglob('*')):
    if source.suffix.lower() not in ('.png', '.jpg', '.jpeg'):
        continue
    with Image.open(source) as opened:
        im = ImageOps.exif_transpose(opened)
        im.thumbnail((1600, 1200), Image.Resampling.LANCZOS)
        dest = source.with_suffix('.webp')
        im.save(dest, 'WEBP', quality=88, method=6)
        thumb = im.copy()
        thumb.thumbnail((480, 960), Image.Resampling.LANCZOS)
        small = source.with_name(source.stem + '-480.webp')
        thumb.save(small, 'WEBP', quality=85, method=6)
        key = source.relative_to(ROOT).as_posix()
        manifest[key] = {
            'src': dest.relative_to(ROOT).as_posix(),
            'small': small.relative_to(ROOT).as_posix(),
            'width': im.width, 'height': im.height, 'smallWidth': thumb.width
        }
        report.append({'file': key, 'before': source.stat().st_size,
                       'after': dest.stat().st_size, 'small': small.stat().st_size})

for source in sorted((ROOT / 'digital/avatars').glob('*.png')):
    with Image.open(source) as opened:
        im = ImageOps.exif_transpose(opened)
        im.thumbnail((1200, 1600), Image.Resampling.LANCZOS)
        full = source.with_suffix('.webp')
        im.save(full, 'WEBP', quality=86, method=6)
        im.thumbnail((480, 640), Image.Resampling.LANCZOS)
        small = source.with_name(source.stem + '-480.webp')
        im.save(small, 'WEBP', quality=83, method=6)
        report.append({'file': source.relative_to(ROOT).as_posix(),
                       'before': source.stat().st_size, 'after': full.stat().st_size,
                       'small': small.stat().st_size})

(ROOT / 'image-manifest.json').write_text(json.dumps(manifest, ensure_ascii=False), encoding='utf-8')
out = ROOT.parent.parent / 'outputs/image-optimization.json'
out.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps({'before': sum(x['before'] for x in report),
                  'full': sum(x['after'] for x in report),
                  'small': sum(x['small'] for x in report),
                  'collage': next(x for x in report if x['file'].endswith('plant-collage.png'))}))

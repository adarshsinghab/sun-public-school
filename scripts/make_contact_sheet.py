import os
from PIL import Image

src_dir = r"D:\Sun Public School\IMAGES\students"
thumb_dir = r"D:\Sun Public School\Sun Scroll\public\assets\student_thumbs"
os.makedirs(thumb_dir, exist_ok=True)

files = sorted([f for f in os.listdir(src_dir) if f.endswith(('.jpg', '.jpeg', '.png'))])

html_lines = [
    '<!DOCTYPE html><html><head><meta charset="utf-8">',
    '<style>',
    'body { font-family: sans-serif; background: #111; color: #eee; margin: 20px; }',
    '.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 15px; }',
    '.item { background: #222; padding: 10px; border-radius: 8px; text-align: center; }',
    'img { max-width: 100%; height: 160px; object-fit: cover; border-radius: 6px; }',
    'p { font-size: 11px; word-break: break-all; margin: 6px 0; color: #aaa; }',
    '</style></head><body>',
    '<h1>Student Images Contact Sheet (113 Images)</h1>',
    '<div class="grid">'
]

for i, f in enumerate(files):
    src_path = os.path.join(src_dir, f)
    thumb_name = f"thumb_{i:03d}.jpg"
    thumb_path = os.path.join(thumb_dir, thumb_name)
    if not os.path.exists(thumb_path):
        try:
            with Image.open(src_path) as im:
                im = im.convert('RGB')
                im.thumbnail((320, 320))
                im.save(thumb_path, 'JPEG', quality=80)
        except Exception as e:
            print(f"Error {f}: {e}")
    html_lines.append(f'<div class="item"><img src="student_thumbs/{thumb_name}"><p><strong>#{i}</strong><br>{f}</p></div>')

html_lines.append('</div></body></html>')

with open(r"D:\Sun Public School\Sun Scroll\public\assets\contact_sheet.html", "w", encoding="utf-8") as out:
    out.write('\n'.join(html_lines))

print(f"Done! Created contact sheet for {len(files)} images.")

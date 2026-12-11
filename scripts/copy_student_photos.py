import os
import shutil
from PIL import Image

src_dir = r"D:\Sun Public School\IMAGES\students"
dst_dir = r"D:\Sun Public School\Sun Scroll\public\assets\images\students"
os.makedirs(dst_dir, exist_ok=True)

selected = {
    "guru-purnima-project.jpg": "WhatsApp Image 2026-09-29 at 10.19.28 AM.jpeg",
    "regional-culture-craft.jpg": "WhatsApp Image 2026-09-29 at 10.19.40 AM.jpeg",
    "smart-city-commerce.jpg": "WhatsApp Image 2026-09-29 at 10.19.46 AM.jpeg",
    "science-coffee-project.jpg": "WhatsApp Image 2026-09-29 at 10.19.37 AM.jpeg",
    "fine-arts-traditional.jpg": "WhatsApp Image 2026-09-29 at 10.19.51 AM.jpeg",
    "early-years-splash.jpg": "WhatsApp Image 2026-09-25 at 1.07.11 PM.jpeg",
    "patriotic-independence-day.jpg": "WhatsApp Image 2026-09-25 at 1.07.25 PM (1).jpeg",
    "early-years-rakhi.jpg": "WhatsApp Image 2026-09-25 at 1.07.03 PM.jpeg",
}

for name, orig in selected.items():
    s = os.path.join(src_dir, orig)
    d = os.path.join(dst_dir, name)
    if os.path.exists(s):
        with Image.open(s) as im:
            im = im.convert('RGB')
            # Resize max dimension to 1200 for clean web optimization
            im.thumbnail((1200, 1200), Image.Resampling.LANCZOS)
            im.save(d, 'JPEG', quality=88, optimize=True)
            print(f"Saved {name}: {im.size[0]}x{im.size[1]} ({os.path.getsize(d)//1024} KB)")
    else:
        print(f"Missing: {s}")

print("Student photos ready!")

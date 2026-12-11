import os
from PIL import Image

vdir = r"D:\Sun Public School\Sun Scroll\public\assets\video_previews"
for f in sorted(os.listdir(vdir)):
    p = os.path.join(vdir, f)
    im = Image.open(p)
    w, h = im.size
    print(f"{f}: {w}x{h}, mode={im.mode}")

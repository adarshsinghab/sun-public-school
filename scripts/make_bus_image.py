from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np

# Load original image
im = Image.open(r'D:\Sun Public School\Sun Scroll\public\assets\images\bus_candidate2.jpg').convert('RGBA')

# 1. Update the glass arch letters: 'CPS' -> 'SPS'
# In cps_arch: window is from x: 865 to 925, y: 195 to 225
# Specifically, 'C' is roughly at x: 868 to 885, y: 200 to 220
# We can sample the window glass texture from adjacent window pixels (x: 850 to 865)
# and clone it over the 'C', then draw an 'S' in matching dark green/black font!
glass_sample = im.crop((850, 200, 865, 222))
im.paste(glass_sample, (868, 200))
draw = ImageDraw.Draw(im)
font_arch = ImageFont.truetype(r'C:\Windows\Fonts\arialbd.ttf', 20)
# Draw 'S' matching 'P' and 'S'
draw.text((868, 198), 'S', fill=(20, 60, 45, 230), font=font_arch)

# 2. Update the bus destination banner:
# Original banner box: x from 698 to 880, y from 234 to 260
# Let's create an overlay banner that matches the curvature and shading
banner_w = 184
banner_h = 26

# Create a high-res banner patch for smooth text
scale = 4
patch = Image.new('RGBA', (banner_w * scale, banner_h * scale), (0, 0, 0, 0))
p_draw = ImageDraw.Draw(patch)

# Rich royal blue gradient background matching Indian school bus header boards
for y_idx in range(banner_h * scale):
    ratio = y_idx / (banner_h * scale)
    r = int(12 * (1 - ratio) + 8 * ratio)
    g = int(45 * (1 - ratio) + 30 * ratio)
    b = int(160 * (1 - ratio) + 120 * ratio)
    p_draw.line([(0, y_idx), (banner_w * scale, y_idx)], fill=(r, g, b, 255))

# Pink/magenta accent underline (classic Indian school bus livery)
p_draw.rectangle([(0, (banner_h - 2) * scale), (banner_w * scale, banner_h * scale)], fill=(220, 30, 110, 255))
# Thin white top accent
p_draw.line([(0, 0), (banner_w * scale, 0)], fill=(255, 255, 255, 180), width=scale)

# Text: "SUN PUBLIC SCHOOL"
font_bus = ImageFont.truetype(r'C:\Windows\Fonts\trebucbd.ttf', 14 * scale)
text = "SUN PUBLIC SCHOOL"
bbox = font_bus.getbbox(text)
tw = bbox[2] - bbox[0]
th = bbox[3] - bbox[1]
tx = (banner_w * scale - tw) // 2
ty = ((banner_h - 4) * scale - th) // 2 - int(scale * 1)

# Subtle shadow
p_draw.text((tx + scale, ty + scale), text, fill=(0, 10, 40, 180), font=font_bus)
# Crisp white text
p_draw.text((tx, ty), text, fill=(255, 255, 255, 255), font=font_bus)

# Resize down with high quality Lanczos anti-aliasing
patch = patch.resize((banner_w, banner_h), Image.Resampling.LANCZOS)

# Paste on the bus windshield
im.paste(patch, (698, 235), patch)

final_img = im.convert('RGB')
final_img.save(r'D:\Sun Public School\Sun Scroll\public\assets\images\transport-bus.jpg', quality=95)
print('Successfully generated and updated public/assets/images/transport-bus.jpg!')

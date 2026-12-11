import os
from PIL import Image

src_dir = r"D:\Sun Public School\Sun Scroll\public\assets\images\faculty"
os.makedirs(src_dir, exist_ok=True)

portraits = [
    {
        "src": r"D:\Sun Public School\faculty\Mr Jay Chandrakar Sir-Chairman.jpeg",
        "dst": os.path.join(src_dir, "jay-chandrakar-chairman.jpg"),
        "crop_box": None # Already 3:4 portrait
    },
    {
        "src": r"C:\Users\LENOVO\.gemini\antigravity-ide\brain\4b5edc32-36d0-4896-87a5-cf615b6a1d9c\principal_farhina_qazi_1790695154838.jpg",
        "dst": os.path.join(src_dir, "farhina-qazi-principal.jpg"),
        "crop_box": None
    },
    {
        "src": r"C:\Users\LENOVO\.gemini\antigravity-ide\brain\4b5edc32-36d0-4896-87a5-cf615b6a1d9c\director_hs_verma_1790695200826.jpg",
        "dst": os.path.join(src_dir, "hs-verma-director.jpg"),
        "crop_box": None
    },
    {
        "src": r"C:\Users\LENOVO\.gemini\antigravity-ide\brain\4b5edc32-36d0-4896-87a5-cf615b6a1d9c\coordinator_rachana_soni_1790695631904.jpg",
        "dst": os.path.join(src_dir, "rachana-soni-coordinator.jpg"),
        "crop_box": None
    }
]

for item in portraits:
    img = Image.open(item["src"])
    if img.mode != 'RGB':
        img = img.convert('RGB')
    
    # Target dimension: 900x1200 (3:4 ratio)
    target_w, target_h = 900, 1200
    w, h = img.size
    
    # Calculate crop to center 3:4
    target_ratio = target_w / target_h
    current_ratio = w / h
    
    if current_ratio > target_ratio:
        # Too wide, crop sides
        new_w = int(h * target_ratio)
        left = (w - new_w) // 2
        img = img.crop((left, 0, left + new_w, h))
    else:
        # Too tall, crop top/bottom slightly
        new_h = int(w / target_ratio)
        top = int((h - new_h) * 0.2) # Bias slightly towards top for headshots
        img = img.crop((0, top, w, top + new_h))
        
    img = img.resize((target_w, target_h), Image.Resampling.LANCZOS)
    img.save(item["dst"], "JPEG", quality=88, optimize=True)
    print(f"Saved: {item['dst']} ({os.path.getsize(item['dst'])/1024:.1f} KB)")

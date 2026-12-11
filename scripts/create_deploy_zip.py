import os
import zipfile

dist_dir = r"D:\Sun Public School\Sun Scroll\dist"
zip_paths = [
    r"D:\Sun Public School\Sun Scroll\deploy.zip",
    r"D:\Sun Public School\deploy.zip"
]

for zip_path in zip_paths:
    with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk(dist_dir):
            for file in files:
                abs_file = os.path.join(root, file)
                rel_file = os.path.relpath(abs_file, dist_dir)
                zipf.write(abs_file, rel_file)
    print(f"Created deploy zip: {zip_path} ({os.path.getsize(zip_path)/(1024*1024):.2f} MB)")

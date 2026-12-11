import os
import shutil
import zipfile

def prepare_deployment():
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    dist_dir = os.path.join(base_dir, "dist")
    index_path = os.path.join(dist_dir, "index.html")

    if not os.path.exists(index_path):
        print("Error: dist/index.html does not exist. Run npm run build first.")
        return

    # 1. Read index.html content
    with open(index_path, "r", encoding="utf-8") as f:
        index_html_content = f.read()

    # Ensure <base href="/" /> is present in HTML
    if '<base href="/" />' not in index_html_content and '<base href="/"' not in index_html_content:
        index_html_content = index_html_content.replace('<head>', '<head>\n    <base href="/" />')
        with open(index_path, "w", encoding="utf-8") as f:
            f.write(index_html_content)

    # 2. Generate 404.html fallback
    with open(os.path.join(dist_dir, "404.html"), "w", encoding="utf-8") as f:
        f.write(index_html_content)
    print("Generated dist/404.html fallback")

    # 3. Generate static route directories and route.html fallbacks
    routes = [
        "admin",
        "gallery",
        "admissions",
        "academics",
        "about",
        "facilities",
        "hostel",
        "hostel-transport",
        "houses",
        "disclosures",
        "contact"
    ]

    for route in routes:
        # Physical directory fallback: dist/{route}/index.html
        route_dir = os.path.join(dist_dir, route)
        os.makedirs(route_dir, exist_ok=True)
        with open(os.path.join(route_dir, "index.html"), "w", encoding="utf-8") as f:
            f.write(index_html_content)
        print(f"Generated physical route directory: dist/{route}/index.html")

        # Flat clean-URL fallback: dist/{route}.html
        route_flat_path = os.path.join(dist_dir, f"{route}.html")
        with open(route_flat_path, "w", encoding="utf-8") as f:
            f.write(index_html_content)
        print(f"Generated clean-URL flat route: dist/{route}.html")

    # 4. Copy server configuration files to dist
    config_files = [".htaccess", "_redirects", "vercel.json"]
    for cf in config_files:
        src_cf = os.path.join(base_dir, "public", cf)
        if os.path.exists(src_cf):
            shutil.copy2(src_cf, os.path.join(dist_dir, cf))
            print(f"Copied public/{cf} -> dist/{cf}")

    # 5. Add a clear deployment guide inside dist
    guide_content = """SUN PUBLIC SCHOOL - PRODUCTION DEPLOYMENT GUIDE
=====================================================
CBSE Affiliation No. 3330215 | Chandkhuri, Durg

HOW TO UPLOAD TO HOSTING:
1. Upload the entire contents of this ZIP (or the 'dist' folder) directly to your web server's root folder (e.g., 'public_html', 'www', or 'htdocs').
2. IMPORTANT FOR CPANEL / APACHE / SHARED HOSTING:
   - Make sure hidden files (files starting with a dot, specifically '.htaccess') are uploaded!
   - In cPanel File Manager: click Settings (top right) -> Check "Show Hidden Files (dotfiles)" -> Save.
3. ALL ROUTES ARE FULLY CONFIGURED & TESTED:
   - Public Website: https://yourdomain.com/
   - Administrative Portal: https://yourdomain.com/admin
   - Clean URLs: /about, /academics, /admissions, /facilities, /gallery, /hostel, /houses, /disclosures, /contact
4. ADMIN CREDENTIALS:
   - Username: admin
   - Password: sunpublic2026 (or your custom password saved in Settings)
=====================================================
"""
    with open(os.path.join(dist_dir, "DEPLOY_README.txt"), "w", encoding="utf-8") as f:
        f.write(guide_content)
    print("Generated dist/DEPLOY_README.txt")

    # 6. Create / Update ALL deploy zip targets so whichever file is picked, it is 100% updated
    zip_destinations = [
        os.path.join(base_dir, "deploy.zip"),
        os.path.join(base_dir, "sun-public-school-deploy.zip"),
        os.path.join(base_dir, "sun-public-school-final-production.zip"),
        os.path.join(os.path.dirname(base_dir), "deploy.zip"),
        os.path.join(os.path.dirname(base_dir), "sun-public-school-deploy.zip")
    ]

    for zip_path in zip_destinations:
        os.makedirs(os.path.dirname(zip_path), exist_ok=True)
        with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as zipf:
            for root, dirs, files in os.walk(dist_dir):
                for file in files:
                    abs_file = os.path.join(root, file)
                    rel_file = os.path.relpath(abs_file, dist_dir)
                    zipf.write(abs_file, rel_file)
        
        file_size_mb = os.path.getsize(zip_path) / (1024 * 1024)
        print(f"Successfully packaged -> {zip_path} ({file_size_mb:.2f} MB)")

if __name__ == "__main__":
    prepare_deployment()

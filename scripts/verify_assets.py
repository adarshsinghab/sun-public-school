import re
import os

ts_files = []
for root, dirs, files in os.walk('src'):
    for f in files:
        if f.endswith(('.ts', '.tsx')):
            ts_files.append(os.path.join(root, f))

asset_regex = re.compile(r'["\'](/assets/[^"\']+)["\']')
found_assets = set()

for file_path in ts_files:
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    for match in asset_regex.findall(content):
        found_assets.add(match)

print(f"Total unique referenced /assets/ paths: {len(found_assets)}")

missing_assets = []
existing_assets = []

for asset in sorted(found_assets):
    disk_path = os.path.join('public', asset.lstrip('/'))
    if os.path.exists(disk_path):
        existing_assets.append((asset, os.path.getsize(disk_path)))
    else:
        missing_assets.append(asset)

print("\n--- Existing Assets ---")
for a, s in existing_assets:
    print(f"  OK ({s/1024:.1f} KB): {a}")

print(f"\n--- Missing Assets ({len(missing_assets)}) ---")
for m in missing_assets:
    print(f"  MISSING: {m}")

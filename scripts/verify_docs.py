import re
import os

with open('src/data/documentsData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

ids = re.findall(r'id:\s*["\']([^"\']+)["\']', text)
print(f"Total Document IDs: {len(ids)}")
seen = set()
duplicates = []
for i in ids:
    if i in seen:
        duplicates.append(i)
    seen.add(i)
print(f"Duplicate IDs: {duplicates}")

pdf_urls = re.findall(r'pdfUrl:\s*["\']([^"\']+)["\']', text)
print(f"Total PDF URLs: {len(pdf_urls)}")
missing = []
for url in pdf_urls:
    clean_path = url.lstrip('/')
    full_path = os.path.join('public', clean_path)
    if not os.path.exists(full_path):
        missing.append((url, full_path))

print(f"Missing PDFs: {missing}")

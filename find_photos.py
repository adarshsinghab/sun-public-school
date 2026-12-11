import re
with open(r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\4d590a75-a448-49d4-bc18-41d6b678a627\.system_generated\steps\523\content.md', 'r', encoding='utf-8', errors='ignore') as f:
    text = f.read()

urls = re.findall(r'https://lh3\.googleusercontent\.com/pw/[^\s\"\'<>]+', text)
print(f'Found {len(urls)} lh3/pw URLs')
unique_urls = list(dict.fromkeys(urls))
for u in unique_urls[:10]:
    print(u)

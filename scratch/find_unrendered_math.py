import os
import re

pattern = re.compile(r'`(\$\$[\s\S]*?\$\$|\$[^`\n]+\$)`')

for root, dirs, files in os.walk('.'):
    if any(x in root for x in ['.git', 'node_modules', '.gemini', 'dist', 'build']):
        continue
    for f in files:
        if f.endswith(('.qmd', '.md', '.ts', '.tsx')):
            path = os.path.join(root, f)
            with open(path, 'r', encoding='utf-8') as fh:
                content = fh.read()
            matches = pattern.findall(content)
            if matches:
                print(f"{path}: {len(matches)} matches")
                for m in matches[:5]:
                    print(f"   {m}")

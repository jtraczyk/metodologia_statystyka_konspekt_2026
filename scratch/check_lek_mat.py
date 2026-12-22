import os
import re

patterns = [
    # (regex_pattern, replacement)
    (re.compile(r'Skrócon[a-ząćęłńóśźż]+ Skal[a-ząćęłńóśźż]+ Lęku Matematycznego', re.IGNORECASE), lambda m: m.group(0).replace('Lęku Matematycznego', 'Lęku przed Matematyką').replace('lęku matematycznego', 'lęku przed matematyką')),
    (re.compile(r'Skal[a-ząćęłńóśźż]+ Lęku Matematycznego', re.IGNORECASE), lambda m: m.group(0).replace('Lęku Matematycznego', 'Lęku przed Matematyką').replace('lęku matematycznego', 'lęku przed matematyką')),
    (re.compile(r'Lękiem matematycznym', re.IGNORECASE), lambda m: 'Lękiem przed matematyką' if m.group(0)[0].isupper() else 'lękiem przed matematyką'),
    (re.compile(r'Lęku matematycznego', re.IGNORECASE), lambda m: 'Lęku przed matematyką' if m.group(0)[0].isupper() else 'lęku przed matematyką'),
    (re.compile(r'Lęku matematycznym', re.IGNORECASE), lambda m: 'Lęku przed matematyką' if m.group(0)[0].isupper() else 'lęku przed matematyką'),
    (re.compile(r'Lękowi matematycznemu', re.IGNORECASE), lambda m: 'Lękowi przed matematyką' if m.group(0)[0].isupper() else 'lękowi przed matematyką'),
    (re.compile(r'Lęk matematyczny', re.IGNORECASE), lambda m: 'Lęk przed matematyką' if m.group(0)[0].isupper() else 'lęk przed matematyką'),
]

files_to_check = []
for root, dirs, files in os.walk('.'):
    if any(x in root for x in ['.git', 'node_modules', '.gemini', 'dist', 'build']):
        continue
    for f in files:
        if f.endswith(('.qmd', '.md', '.ts', '.tsx', '.mjs')):
            files_to_check.append(os.path.join(root, f))

for path in files_to_check:
    with open(path, 'r', encoding='utf-8') as fh:
        content = fh.read()
    found = False
    for p, _ in patterns:
        if p.search(content):
            found = True
            break
    if found:
        print(f"Match in: {path}")

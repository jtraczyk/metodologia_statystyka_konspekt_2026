files = [
    'konspekt/02-teoria-model-i-hipotezy.qmd',
    'konspekt/03-operacjonalizacja-pomiar-i-proba.qmd',
    'konspekt/09-korelacja-i-wspolzmiennosc.qmd',
    'C:/Users/jtraczyk/.gemini/antigravity/brain/aceac31e-31e9-4945-8b83-5509c8fab36e/scratch/run_sync_content.py'
]

for p in files:
    with open(p, 'r', encoding='utf-8') as f:
        c = f.read()
    c2 = c.replace('Skróconej Skali Lęku Matematycznego', 'Skróconej Skali Lęku przed Matematyką')
    c2 = c2.replace('Skrócona Skala Lęku Matematycznego', 'Skrócona Skala Lęku przed Matematyką')
    c2 = c2.replace('"title": "Lęk matematyczny (AMAS)', '"title": "Lęk przed matematyką (AMAS)')
    if c != c2:
        with open(p, 'w', encoding='utf-8') as f:
            f.write(c2)
        print('Updated:', p)

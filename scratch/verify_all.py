import os
import re

print("=== AUDYT POPRAWEK ===")

# 1. Sprawdzenie 'aktywne przypominanie'
found_aktywne = []
for root, dirs, files in os.walk('.'):
    if any(x in root for x in ['.git', 'node_modules', '.gemini', 'dist', 'build']):
        continue
    for f in files:
        if f.endswith(('.ts', '.tsx', '.qmd', '.md', '.json', '.html')):
            p = os.path.join(root, f)
            with open(p, 'r', encoding='utf-8') as fh:
                if 'aktywne przypominanie' in fh.read().lower():
                    found_aktywne.append(p)
print(f"1. 'Aktywne przypominanie' (powinno być 0): {len(found_aktywne)} -> {found_aktywne}")

# 2. Sprawdzenie 'lęk matematyczn'
found_lek = []
for root, dirs, files in os.walk('.'):
    if any(x in root for x in ['.git', 'node_modules', '.gemini', 'dist', 'build', 'scratch']):
        continue
    for f in files:
        if f.endswith(('.ts', '.tsx', '.qmd', '.md', '.json')):
            p = os.path.join(root, f)
            with open(p, 'r', encoding='utf-8') as fh:
                text = fh.read()
                matches = re.findall(r'[Ll]ęk[a-ząćęłńóśźż]* matematyczn[a-ząćęłńóśźż]*', text)
                if matches:
                    found_lek.append((p, matches))
print(f"2. 'Lęk matematyczny' infleksje (powinno być 0): {len(found_lek)}")
for p, m in found_lek:
    print(f"   {p}: {m}")

# 3. Sprawdzenie 'Populacja skośna' i 'Populacja dwumodalna' w lab-2
with open('src/data/labTutorials.ts', 'r', encoding='utf-8') as f:
    lab_tut = f.read()

has_pop_skosna = 'Populacja skośna' in lab_tut
has_pop_dwumodalna = 'Populacja dwumodalna' in lab_tut
print(f"3. W labTutorials.ts:")
print(f"   'Populacja skośna' obecna: {has_pop_skosna}")
print(f"   'Populacja dwumodalna' obecna: {has_pop_dwumodalna}")

# 4. Sprawdzenie usunięcia observation w lab-6
has_obs_r2 = 'interpretację współczynnika $r$ warto uzupełniać o wartość $R^2$' in lab_tut
has_obs_anscombe = 'Zjawisko to ilustruje czwarty zbiór Kwartetu Anscombe’a' in lab_tut
print(f"4. Usunięte observations w lab-6:")
print(f"   observation R² obecna: {has_obs_r2}")
print(f"   observation Anscombe obecna: {has_obs_anscombe}")

# 5. Sprawdzenie tytułu tabeli korelacji w standardach APA7
with open('konspekt/09-korelacja-i-wspolzmiennosc.qmd', 'r', encoding='utf-8') as f:
    k09 = f.read()
print(f"5. W konspekt/09:")
print(f"   'Macierz korelacji w standardach APA7' obecna: {'Macierz korelacji w standardach APA7' in k09}")
print(f"   'Wzorcowa trójkątna tabela' obecna: {'Wzorcowa trójkątna tabela' in k09}")

# 6. Sprawdzenie renderowania r(N - 2), r(98), r(N - 3) w courseChapters.ts
with open('src/data/courseChapters.ts', 'r', encoding='utf-8') as f:
    c_text = f.read()

has_data_math_rn2 = 'data-math="r(N - 2)"' in c_text
has_data_math_r98 = 'data-math="r(98) = -0{,}65"' in c_text
has_data_math_rn3 = 'data-math="r(N - 3)"' in c_text
has_data_math_t67 = 'data-math="t(67{,}27)"' in c_text

print(f"6. W courseChapters.ts (prawidłowo wyrenderowane tagi KaTeX data-math):")
print(f"   data-math=\"r(N - 2)\": {has_data_math_rn2}")
print(f"   data-math=\"r(98) = -0{{,}}65\": {has_data_math_r98}")
print(f"   data-math=\"r(N - 3)\": {has_data_math_rn3}")
print(f"   data-math=\"t(67{{,}}27)\": {has_data_math_t67}")

# 7. Sprawdzenie czy zostały jakiekolwiek backticki z formułami w qmd/md
pattern = re.compile(r'`(\$\$[\s\S]*?\$\$|\$[^`\n]+\$)`')
found_backticked = []
for root, dirs, files in os.walk('.'):
    if any(x in root for x in ['.git', 'node_modules', '.gemini', 'dist', 'build', 'scratch']):
        continue
    for f in files:
        if f.endswith(('.qmd', '.md')):
            p = os.path.join(root, f)
            with open(p, 'r', encoding='utf-8') as fh:
                matches = pattern.findall(fh.read())
                if matches:
                    found_backticked.append((p, matches))
print(f"7. Nierozwinięte formuły w backtickach w plikach qmd/md (powinno być 0): {len(found_backticked)}")
for p, m in found_backticked:
    print(f"   {p}: {m}")

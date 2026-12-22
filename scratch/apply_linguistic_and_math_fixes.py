import re

def replace_in_file(path, replacements):
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    orig = content
    for target, rep in replacements:
        if target not in content:
            print(f"WARNING: Target not found in {path}:\n{target[:80]}...")
        else:
            content = content.replace(target, rep)
            print(f"SUCCESS in {path}: Replaced target")
    if content != orig:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Saved {path}")

# 1. 08-porownywanie-grup-test-t.qmd
replace_in_file('konspekt/08-porownywanie-grup-test-t.qmd', [
    ('`$t(67,27)$`', '$t(67{,}27)$'),
    ('`$p < 0{,}001$`', '$p < 0{,}001$'),
    ('`$t(67{,}27) = 3{,}65$`', '$t(67{,}27) = 3{,}65$'),
])

# 2. 09-korelacja-i-wspolzmiennosc.qmd
replace_in_file('konspekt/09-korelacja-i-wspolzmiennosc.qmd', [
    ('#### C. Wzorcowa trójkątna tabela (macierz) korelacji w standardzie APA 7', '#### C. Macierz korelacji w standardach APA7'),
    ('`$r(N - 2)$`', '$r(N - 2)$'),
    ('`$r(98) = -0{,}65$`', '$r(98) = -0{,}65$'),
    ('`$r(N - 3)$`', '$r(N - 3)$'),
    ('nasilenie lęku matematycznego', 'nasilenie lęku przed matematyką'),
    ('wyższy lęk matematyczny', 'wyższy lęk przed matematyką'),
    ('lękiem matematycznym a wynikiem testu', 'lękiem przed matematyką a wynikiem testu'),
    ('Lęk matematyczny (`lek_amas`)', 'Lęk przed matematyką (`lek_amas`)'),
    ('lęku matematycznego i wynik kolokwium', 'lęku przed matematyką i wynik kolokwium'),
    ('poziomem lęku matematycznego', 'poziomem lęku przed matematyką'),
    ('Lęk matematyczny dzielił z wynikiem testu', 'Lęk przed matematyką dzielił z wynikiem testu'),
    ('między lękiem matematycznym ($Me = 23{,}00$', 'między lękiem przed matematyką ($Me = 23{,}00$'),
    ('1. Lęk matematyczny (AMAS)', '1. Lęk przed matematyką (AMAS)'),
    ('xlab = "Lęk matematyczny (AMAS)"', 'xlab = "Lęk przed matematyką (AMAS)"'),
    ('przypadek lęku matematycznego AMAS', 'przypadek lęku przed matematyką AMAS'),
    ('„lęk matematyczny obniżył wynik egzaminu”', '„lęk przed matematyką obniżył wynik egzaminu”'),
    ('między nasileniem lęku matematycznego a wynikiem', 'między nasileniem lęku przed matematyką a wynikiem'),
])

# 3. zasoby/sciagawka-dobor-testu-i-apa7.md
replace_in_file('zasoby/sciagawka-dobor-testu-i-apa7.md', [
    ('`$M = 27{,}53$; $SD = 6{,}26$`', '$M = 27{,}53$; $SD = 6{,}26$'),
    ('lękiem matematycznym mierzonym skalą AMAS', 'lękiem przed matematyką mierzonym skalą AMAS'),
    ('Lęk matematyczny dzielił z wynikiem testu', 'Lęk przed matematyką dzielił z wynikiem testu'),
])

# 4. konspekt/04-statystyka-opisowa-i-wizualizacja.qmd
replace_in_file('konspekt/04-statystyka-opisowa-i-wizualizacja.qmd', [
    ('# Podstawowe miary tendencji centralnej i dyspersji dla lęku matematycznego (AMAS)', '# Podstawowe miary tendencji centralnej i dyspersji dla lęku przed matematyką (AMAS)'),
])

# 5. konspekt/05-rozklad-z-proby-ctg-i-przedzialy-ufnosci.qmd
replace_in_file('konspekt/05-rozklad-z-proby-ctg-i-przedzialy-ufnosci.qmd', [
    ('zmierzono lęk matematyczny skalą AMAS', 'zmierzono lęk przed matematyką skalą AMAS'),
])

# 6. cwiczenia/02-formulowanie-i-korekta-hipotez.md
replace_in_file('cwiczenia/02-formulowanie-i-korekta-hipotez.md', [
    ('nasilenie lęku matematycznego mierzone wynikiem w Skróconej Skali Lęku Matematycznego (AMAS).', 'nasilenie lęku przed matematyką mierzone wynikiem w Skróconej Skali Lęku przed Matematyką (AMAS).'),
])

# 7. dane/README.md
replace_in_file('dane/README.md', [
    ('Wynik w Skróconej Skali Lęku Matematycznego (AMAS)', 'Wynik w Skróconej Skali Lęku przed Matematyką (AMAS)'),
])

# 8. src/data/courseDatasets.ts
replace_in_file('src/data/courseDatasets.ts', [
    ('"title": "Lęk matematyczny (AMAS), warsztat redukcji lęku a wynik kolokwium ze statystyki",', '"title": "Lęk przed matematyką (AMAS), warsztat redukcji lęku a wynik kolokwium ze statystyki",'),
    ('"desc": "Wynik w Skróconej Skali Lęku Matematycznego AMAS (9–45)",', '"desc": "Wynik w Skróconej Skali Lęku przed Matematyką AMAS (9–45)",'),
])

# 9. src/data/moduleQuizzes.ts
replace_in_file('src/data/moduleQuizzes.ts', [
    ("'Im wyższy wynik w skali lęku matematycznego AMAS, tym niższy wynik w teście ze statystyki.'", "'Im wyższy wynik w skali lęku przed matematyką AMAS, tym niższy wynik w teście ze statystyki.'"),
    ("W badaniu uzyskano współczynnik korelacji liniowej $r$ Pearsona między lękiem matematycznym a wynikiem egzaminu równy $r = -0{,}50$ ($p < 0{,}001$). Jaki odsetek wariancji wyników egzaminu jest wspólny z lękiem matematycznym?", "W badaniu uzyskano współczynnik korelacji liniowej $r$ Pearsona między lękiem przed matematyką a wynikiem egzaminu równy $r = -0{,}50$ ($p < 0{,}001$). Jaki odsetek wariancji wyników egzaminu jest wspólny z lękiem przed matematyką?"),
])

# 10. src/components/CourseMaterialsReader.tsx
replace_in_file('src/components/CourseMaterialsReader.tsx', [
    ("{ file: 'lek-matematyczny-amas.csv', label: '2. Lęk matematyczny AMAS (N = 100)' }", "{ file: 'lek-matematyczny-amas.csv', label: '2. Lęk przed matematyką AMAS (N = 100)' }"),
])

# 11. konspekt/index.qmd
replace_in_file('konspekt/index.qmd', [
    ('na końcu każdego z 12 modułów rozwiąż interaktywne **pytania samokontrolne**', 'na końcu każdego z 12 modułów rozwiąż interaktywny **Quiz (pytania dotyczące zagadnień z modułu)**'),
])

# 12. README.md
replace_in_file('README.md', [
    ('pytaniami samokontrolnymi', 'pytaniami dotyczącymi zagadnień z modułu (Quiz)'),
])

# 13. scripts/build-content.mjs
replace_in_file('scripts/build-content.mjs', [
    ("title: 'Lęk matematyczny (AMAS), warsztat redukcji lęku a wynik kolokwium ze statystyki',", "title: 'Lęk przed matematyką (AMAS), warsztat redukcji lęku a wynik kolokwium ze statystyki',"),
    ("{ name: 'lek_amas', desc: 'Wynik w Skróconej Skali Lęku Matematycznego AMAS (9–45)', scale: 'Quasi-interwałowa' },", "{ name: 'lek_amas', desc: 'Wynik w Skróconej Skali Lęku przed Matematyką AMAS (9–45)', scale: 'Quasi-interwałowa' },"),
])

print("All replacements done!")

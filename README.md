# Metodologia badań psychologicznych i statystyka

**Autor:** dr hab. Jakub Traczyk, prof. USWPS · [Centrum Badań nad Wspieraniem Podejmowania Decyzji (CRIDM)](https://cridm.edu.pl) · Uniwersytet SWPS

Repozytorium dydaktyczne dla studentek i studentów psychologii obejmujące **12-modułowy konspekt kursu** (z protokołami analiz w **jamovi** i **R**, standardem raportowania **APA 7** oraz quizami sprawdzającymi), **7 interaktywnych laboratoriów symulacyjnych**, **4 zestawy ćwiczeń z rozwiązaniami**, **zbiory danych CSV**, **prezentację wykładową** oraz **ujednolicony słownik terminologiczny PL–EN (80 pojęć)**.

🌐 **Strona kursu online:** [https://jtraczyk.github.io/metodologia-i-statystyka/](https://jtraczyk.github.io/metodologia-i-statystyka/)

---

## Zawartość projektu

### 1. Konspekt kursu (`konspekt/`)

Wszystkie rozdziały można czytać w czytniku na stronie kursu lub pobrać w jednym, spójnym pliku PDF: [`zasoby/konspekt-metodologia-i-statystyka.pdf`](zasoby/konspekt-metodologia-i-statystyka.pdf).

| Nr | Moduł tematyczny | Kluczowe zagadnienia | Powiązana praktyka |
| :---: | :--- | :--- | :--- |
| **01** | [Epistemologiczne podstawy psychologii: nauka a wiedza potoczna](konspekt/01-nauka-a-wiedza-potoczna.qmd) | Wiedza naukowa a potoczna, błędy poznawcze, neuromity, aktywny warunek kontrolny (FIT vs MI). | [`interwencja-wyobrazeniowa-fit.csv`](dane/interwencja-wyobrazeniowa-fit.csv) |
| **02** | [Teoria naukowa, model i formułowanie hipotez](konspekt/02-teoria-model-i-hipotezy.qmd) | Teoria, model, konstrukt, falsyfikacjonizm Poppera, hipotezy $H_0$ i $H_1$. | [Ćwiczenie 2: Hipotezy](cwiczenia/02-formulowanie-i-korekta-hipotez.md) |
| **03** | [Operacjonalizacja zmiennych, teoria pomiaru i dobór próby](konspekt/03-operacjonalizacja-pomiar-i-proba.qmd) | Rodzaje zmiennych, skale pomiarowe Stevensa, losowy i nielosowy dobór próby. | [Ćwiczenie 1: Skale](cwiczenia/01-rozpoznawanie-zmiennych-i-skal.md) · [`lek-matematyczny-amas.csv`](dane/lek-matematyczny-amas.csv) |
| **04** | [Statystyka opisowa, rozkłady zmiennych i wizualizacja danych](konspekt/04-statystyka-opisowa-i-wizualizacja.qmd) | $Mo, Me, M$, $IQR, s^2, SD, CV$, rozkład normalny, skośność, kurtoza, wykresy skrzynkowe, wiolinowe i Q–Q. | **Laboratorium 1** · **Laboratorium 3** |
| **05** | [Od próby do populacji: CTG, błąd standardowy i przedziały ufności](konspekt/05-rozklad-z-proby-ctg-i-przedzialy-ufnosci.qmd) | Prawo wielkich liczb, centralne twierdzenie graniczne (CTG), $SD$ a $SE$, interpretacja $95\%\text{ CI}$. | **Laboratorium 2** · **Laboratorium 4** |
| **06** | [Dwa nurty psychologii: plany eksperymentalne, quasi-eksperymentalne i korelacyjne](konspekt/06-modele-badawcze-eksperyment-a-korelacja.qmd) | Triada eksperymentalna, kanon jednej różnicy, eksperyment a badanie korelacyjne i quasi-eksperymentalne. | [Ćwiczenie 2 (Część B)](cwiczenia/02-formulowanie-i-korekta-hipotez.md) |
| **07** | [Jakość planu badawczego i pomiaru: trafność, rzetelność i kontrola](konspekt/07-trafnosc-rzetelnosc-i-kontrola.qmd) | Trafność teoretyczna, wewnętrzna, zewnętrzna i ekologiczna; warianty randomizacji; szacowanie rzetelności. | — |
| **08** | [Analiza wyników eksperymentu: test $t$ Studenta, procedura i APA 7](konspekt/08-porownywanie-grup-test-t.qmd) | Stosunek sygnału do szumu, błędy I ($\alpha$) i II ($\beta$) rodzaju, test $t$ Studenta i Welcha, test $U$ Manna-Whitneya. | **Laboratorium 5** · [`lek-matematyczny-amas.csv`](dane/lek-matematyczny-amas.csv) |
| **09** | [Analiza współzmienności: korelacje i kontrola trzeciej zmiennej](konspekt/09-korelacja-i-wspolzmiennosc.qmd) | $r$ Pearsona, $R^2$, Kwartet Anscombe’a, $\rho$ Spearmana, $\tau$ Kendalla, $\chi^2$, korelacja cząstkowa i semicząstkowa ($sr$). | **Laboratorium 6** · [`sen-stres-koncentracja.csv`](dane/sen-stres-koncentracja.csv) |
| **10** | [Model regresji liniowej: diagnostyka założeń i raportowanie APA 7](konspekt/10-regresja-liniowa-i-diagnostyka.qmd) | Metoda najmniejszych kwadratów (MNK), $b$, $\beta$, $\Delta R^2$, współliniowość ($VIF$), reszty i odległość Cooka ($D_i$). | **Laboratorium 7** · [`covid-ryzyko-intencje.csv`](dane/covid-ryzyko-intencje.csv) |
| **11** | [Wielkość efektu, moc statystyczna, replikacje i otwarta nauka](konspekt/11-wielkosc-efektu-moc-i-otwarta-nauka.qmd) | $d$ Cohena i $g$ Hedgesa, analiza mocy ($1 - \beta$), wątpliwe praktyki badawcze (QRPs), replikacje, prerejestracja. | **Laboratorium 5** · [Ćwiczenie 3](cwiczenia/03-symulacje-wnioskowania-i-raportowanie-apa.md) |
| **12** | [Źródła danych psychologicznych, współczesne metody i etyka badań](konspekt/12-zrodla-danych-i-etyka-badan.qmd) | Wywiady, sMRI/fMRI/EEG, *Big Data* i LLM, standardy etyczne PTP i APA, decepcja, odkłamanie i unikanie plagiatu. | [Ćwiczenie 4: Etyka i parafraza](cwiczenia/04-etyka-badan-i-parafrazowanie-naukowe.md) |

---

### 2. Interaktywne laboratoria symulacyjne (`src/laboratoria/`)

1. **Laboratorium 1 — Statystyki opisowe i wykres skrzynkowy** (`01-statystyki-opisowe`)
2. **Laboratorium 2 — Centralne twierdzenie graniczne (CTG)** (`02-centralne-twierdzenie-graniczne`)
3. **Laboratorium 3 — Rozkłady zmiennych i wykres kwantylowy (Q–Q)** (`03-rozklady-zmiennych`)
4. **Laboratorium 4 — Przedziały ufności i taniec wartości $p$** (`04-przedzialy-ufnosci`)
5. **Laboratorium 5 — Porównanie dwóch średnich i moc statystyczna** (`05-porownanie-dwoch-srednich`)
6. **Laboratorium 6 — Korelacja liniowa i wspólna wariancja** (`06-korelacja`)
7. **Laboratorium 7 — Regresja liniowa prosta (2D) i wielokrotna (3D)** (`07-regresja-liniowa`)

---

### 3. Ćwiczenia, dane, słownik i prezentacja wykładowa

- **[Konspekt kursu PDF (`zasoby/konspekt-metodologia-i-statystyka.pdf`)](zasoby/konspekt-metodologia-i-statystyka.pdf)** — pełna wersja do druku i pracy offline.
- **[Prezentacja wykładowa PDF (`wyklady/`)](wyklady/podstawy-metodologii-i-statystyki-2026-prezentacja.pdf)** — komplet slajdów z wykładu (262 strony).
- **[Kompendium doboru testu i raportowania APA 7 (`zasoby/`)](zasoby/sciagawka-dobor-testu-i-apa7.md)** — drzewo decyzyjne i gotowe wzorce opisu wyników po polsku.
- **[Słownik terminologiczny PL–EN (`SLOWNIK.md`)](SLOWNIK.md)** — 80 ujednoliconych pojęć metodologicznych i statystycznych (w aplikacji dostępny również pod skrótem `Alt + S`).
- **[Zbiory danych CSV i książka kodowa (`dane/README.md`)](dane/README.md):**
  - [`interwencja-wyobrazeniowa-fit.csv`](dane/interwencja-wyobrazeniowa-fit.csv) · [`lek-matematyczny-amas.csv`](dane/lek-matematyczny-amas.csv) · [`sen-stres-koncentracja.csv`](dane/sen-stres-koncentracja.csv) · [`covid-ryzyko-intencje.csv`](dane/covid-ryzyko-intencje.csv)

---

## Budowanie i aktualizacja projektu (dla prowadzących)

Wymagane środowisko: **Node.js 22+**.

```bash
# 1. Instalacja zależności
npm install

# 2. Uruchomienie lokalnego serwera deweloperskiego (synchronizuje treść z konspekt/*.qmd, cwiczenia/*.md, SLOWNIK.md i dane/*.csv)
npm run dev

# 3. Wygenerowanie zaktualizowanego pliku PDF konspektu (zasoby/konspekt-metodologia-i-statystyka.pdf)
npm run build:pdf

# 4. Sprawdzenie typów TypeScript i zbudowanie wersji produkcyjnej do dist/
npm run lint
npm run build
```

### Architektura jednego źródła prawdy
- Edycja treści merytorycznych odbywa się wyłącznie w plikach Markdown/Quarto (`konspekt/*.qmd`, `cwiczenia/*.md`, `zasoby/sciagawka-dobor-testu-i-apa7.md`, `SLOWNIK.md`, `dane/*.csv`).
- Skrypt `scripts/build-content.mjs` automatycznie kompiluje te pliki do modułów danych aplikacji (`src/data/courseChapters.ts`, `src/data/glossaryTerms.ts`, `src/data/courseDatasets.ts`) i kopiuje pliki statyczne do `public/`.
- Publikacja na **GitHub Pages** (`https://jtraczyk.github.io/metodologia-i-statystyka/`) następuje automatycznie po wypchnięciu zmian na gałąź `main` za pośrednictwem workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

---

## Licencja

Materiały dydaktyczne opracowane w Centrum Badań nad Wspieraniem Podejmowania Decyzji (CRIDM), Uniwersytet SWPS we Wrocławiu. Kod aplikacji interaktywnych udostępniany na licencji Apache-2.0.

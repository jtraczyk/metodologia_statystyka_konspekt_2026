# Metodologia badań psychologicznych i statystyka

**Autor:** dr hab. Jakub Traczyk, prof. USWPS · [Centrum Badań nad Wspieraniem Podejmowania Decyzji (CRIDM)](https://cridm.edu.pl) · Uniwersytet SWPS

Zunifikowane repozytorium dydaktyczne dla studentów psychologii łączące **12-modułowy podręcznikowy konspekt kursu** (z przykładami obliczeniowymi, ścieżkami analizy w **jamovi** i **R**, pytaniami dotyczącymi zagadnień z modułu (Quiz) oraz **8 interaktywnymi samouczkami krok po kroku**), **7 interaktywnych laboratoriów symulacyjnych online**, **zestawy ćwiczeń z rozwiązaniami**, **pobieralne zbiory danych CSV**, **slajdy wykładowe** oraz **ujednolicony słownik terminologiczny PL–EN (80 pojęć)**.

🌐 **Portal interaktywny online (Konspekt + Słownik + 7 Laboratoriów):** [https://jtraczyk.github.io/metodologia_statystyka_2026/](https://jtraczyk.github.io/metodologia_statystyka_2026/)

---

## Mapa treści kursu

### Część I. Konspekt kursu (`konspekt/`)

Każdy moduł możesz czytać bezpośrednio na GitHubie, w interaktywnym czytniku w portalu webowym lub pobrać w całości jako plik PDF ([`zasoby/konspekt-kursu-2026.pdf`](zasoby/konspekt-kursu-2026.pdf)).

| Nr | Moduł tematyczny | Kluczowe zagadnienia | Powiązane laboratorium i materiały |
| :---: | :--- | :--- | :--- |
| **00** | [Wprowadzenie i przewodnik po kursie](konspekt/index.qmd) | Znajomość czynna i bierna metodologii, struktura konspektu i sposób pracy z laboratoriami. | [Kompendium APA 7](zasoby/sciagawka-dobor-testu-i-apa7.md) |
| **01** | [Epistemologiczne podstawy psychologii: nauka a wiedza potoczna](konspekt/01-nauka-a-wiedza-potoczna.qmd) | Wiedza naukowa vs potoczna, złudzenie pewności wstecznej, efekt potwierdzenia, studium FIT vs MI, neuromity i pseudonauka. | [`interwencja-wyobrazeniowa-fit.csv`](dane/interwencja-wyobrazeniowa-fit.csv) |
| **02** | [Teoria naukowa, model i formułowanie hipotez](konspekt/02-teoria-model-i-hipotezy.qmd) | Mapa jako metafora teorii, falsyfikacjonizm Poppera a wartość $p$, teoria potrójnego kodowania Dehaene’a (ANS/SNARC), rodzaje i błędy hipotez. | [Ćwiczenie 2: Hipotezy](cwiczenia/02-formulowanie-i-korekta-hipotez.md) |
| **03** | [Operacjonalizacja zmiennych, teoria pomiaru i dobór próby](konspekt/03-operacjonalizacja-pomiar-i-proba.qmd) | Zmienna niezależna, zależna i zakłócająca, skale pomiarowe Stevensa, losowe i nielosowe metody doboru próby. | [Ćwiczenie 1: Skale pomiarowe](cwiczenia/01-rozpoznawanie-zmiennych-i-skal.md) |
| **04** | [Statystyka opisowa, rozkłady zmiennych i wizualizacja danych](konspekt/04-statystyka-opisowa-i-wizualizacja.qmd) | Średnia, mediana, dominanta, rozstęp międzykwartylowy ($IQR$), wariancja a $SD$, rozkład normalny, skośność, kurtoza, wykresy skrzynkowe, wiolinowe i Q–Q. | **Laboratorium #1** oraz **Laboratorium #3** |
| **05** | [Od próby do populacji: CTG, błąd standardowy i przedziały ufności](konspekt/05-rozklad-z-proby-ctg-i-przedzialy-ufnosci.qmd) | Prawo wielkich liczb, centralne twierdzenie graniczne (CTG), różnica między $SD$ a $SE$, częstościowa interpretacja 95% $CI$ i taniec wartości $p$. | **Laboratorium #2** oraz **Laboratorium #4** |
| **06** | [Dwa nurty psychologii: plany eksperymentalne, quasi-eksperymentalne i korelacyjne](konspekt/06-modele-badawcze-eksperyment-a-korelacja.qmd) | Triada eksperymentalna i kanon jednej różnicy, eksperyment laboratoryjny a terenowy, badania korelacyjne, quasi-eksperymentalne i grup naturalnych. | — |
| **07** | [Jakość planu badawczego i pomiaru: trafność, rzetelność i kontrola](konspekt/07-trafnosc-rzetelnosc-i-kontrola.qmd) | Trafność teoretyczna, wewnętrzna, zewnętrzna i ekologiczna, warianty randomizacji, zaślepienie, rodzaje i szacowanie rzetelności. | — |
| **08** | [Analiza wyników eksperymentu: test $t$ Studenta, założenia i błędy wnioskowania](konspekt/08-porownywanie-grup-test-t.qmd) | Sygnał do szumu, testy jedno- i dwustronne, błąd I ($\alpha$) i II ($\beta$) rodzaju, założenia GLM, test $t$ Welcha i test $U$ Manna-Whitneya. | **Laboratorium #5**, [`lek-matematyczny-amas.csv`](dane/lek-matematyczny-amas.csv) |
| **09** | [Analiza współzmienności: korelacje, korelacja pozorna i kontrola trzeciej zmiennej](konspekt/09-korelacja-i-wspolzmiennosc.qmd) | Współczynnik $r$ Pearsona i $R^2$, Kwartet Anscombe’a, $\rho$ Spearmana, $\tau$ Kendalla, $\chi^2$, błąd zdrowego użytkownika (HTZ), korelacja cząstkowa i semicząstkowa ($sr$). | **Laboratorium #6**, [`sen-stres-koncentracja.csv`](dane/sen-stres-koncentracja.csv) |
| **10** | [Model regresji liniowej: regresja prosta, wielokrotna, hierarchiczna i diagnostyka](konspekt/10-regresja-liniowa-i-diagnostyka.qmd) | Metoda najmniejszych kwadratów (MNK), $b$, $\beta$, $\Delta R^2$, współliniowość ($VIF$), homoskedastyczność, normalność reszt i odległość Cooka ($D_i$). | **Laboratorium #7**, [`covid-ryzyko-intencje.csv`](dane/covid-ryzyko-intencje.csv) |
| **11** | [Wielkość efektu, moc statystyczna, replikacje i otwarta nauka](konspekt/11-wielkosc-efektu-moc-i-otwarta-nauka.qmd) | $d$ Cohena i $g$ Hedgesa, analiza mocy i uzasadnianie $N$, wątpliwe praktyki badawcze (QRPs), replikacje (SMAR, *Many Labs*), metaanaliza, prerejestracja i raporty rejestrowane. | **Laboratorium #5**, [Ćwiczenie 3](cwiczenia/03-symulacje-wnioskowania-i-raportowanie-apa.md) |
| **12** | [Źródła danych psychologicznych, współczesne metody badawcze i etyka badań](konspekt/12-zrodla-danych-i-etyka-badan.qmd) | Wywiady i protokoły werbalne, sMRI/fMRI/DTI/EEG, *Big Data* i duże modele językowe (LLM), standardy etyczne PTP/APA, decepcja, odkłamanie (*debriefing*) i unikanie plagiatu. | [Ćwiczenie 4: Etyka i parafraza](cwiczenia/04-etyka-badan-i-parafrazowanie-naukowe.md) |

---

### Część II. Interaktywne laboratoria symulacyjne (`src/laboratoria/`)

W aplikacji webowej dostępnych jest **7 dedykowanych symulatorów dydaktycznych**:

1. **Laboratorium 1 — Statystyki opisowe i wykres skrzynkowy** (`01-statystyki-opisowe`): interaktywne nakładanie wykresu skrzynkowego, wiolinowego i punktów z losowym rozproszeniem (*jitter*), porównywanie rozkładów wielomodalnych i eksport danych CSV.
2. **Laboratorium 2 — Centralne twierdzenie graniczne** (`02-centralne-twierdzenie-graniczne`): animacja losowania prób z populacji normalnej, prawoskośnej, jednostajnej i dwumodalnej oraz zbieżność rozkładu średnich i błędu standardowego $SE$.
3. **Laboratorium 3 — Rozkłady zmiennych i wykres Q–Q** (`03-rozklady-zmiennych`): parametry rozkładu normalnego, skośność ($\gamma_1$), kurtoza ($\gamma_2$), reguła $3\sigma$, standaryzacja $z$ oraz zintegrowany **wykres kwantylowy Q–Q**.
4. **Laboratorium 4 — Przedziały ufności** (`04-przedzialy-ufnosci`): symulacja „tańca przedziałów ufności” ($80\%\text{–}99\%\; CI$) i „tańca wartości $p$” wokół prawdziwej średniej populacji $\mu$.
5. **Laboratorium 5 — Porównanie dwóch średnich i moc testu** (`05-porownanie-dwoch-srednich`): rozkłady $H_0$ i $H_1$, macierz decyzji statystycznych, błędy I ($\alpha$) i II ($\beta$) rodzaju, moc statystyczna ($1 - \beta$) oraz $d$ Cohena.
6. **Laboratorium 6 — Korelacja** (`06-korelacja`): współczynnik $r$ Pearsona, własne punkty odstające dodawane kliknięciem na wykresie, wizualizacja reszt, diagram Venna wspólnej wariancji ($R^2$) i obliczenia krok po kroku.
7. **Laboratorium 7 — Regresja liniowa 2D i 3D** (`07-regresja-liniowa`): prosta regresji 2D i obracalna płaszczyzna MNK w 3D (2 predyktory), generator tabeli APA 7, diagnostyka współliniowości ($VIF$), korelacji semicząstkowej ($sr^2$), założeń reszt i odległości Cooka ($D_i$).

---

### Część III. Słownik, ćwiczenia, zbiory danych i prezentacja wykładowa

- **[Słownik terminologiczny PL–EN (`SLOWNIK.md`)](SLOWNIK.md)** — podręczne zestawienie 80 ustandaryzowanych pojęć metodologicznych i statystycznych z odpowiednikami angielskimi (w aplikacji dostępne także pod skrótem `Alt + S`).
- **[Kompendium: Dobór testu statystycznego i raportowanie APA 7](zasoby/sciagawka-dobor-testu-i-apa7.md)** — algorytm wyboru analizy i gotowe szablony opisu wyników po polsku.
- **[Prezentacja wykładowa PDF (`wyklady/`)](wyklady/podstawy-metodologii-i-statystyki-2026-prezentacja.pdf)** — kompletny zestaw slajdów z wykładu (262 strony).
- **Zestawy ćwiczeń z rozwiązaniami (`cwiczenia/`):**
  - [01 — Rozpoznawanie zmiennych i skal pomiarowych Stevensa](cwiczenia/01-rozpoznawanie-zmiennych-i-skal.md)
  - [02 — Formułowanie, operacjonalizacja i korekta hipotez badawczych](cwiczenia/02-formulowanie-i-korekta-hipotez.md)
  - [03 — Eksperymenty symulacyjne i raportowanie tabel w APA 7](cwiczenia/03-symulacje-wnioskowania-i-raportowanie-apa.md)
  - [04 — Dylematy etyczne i warsztat unikania plagiatu](cwiczenia/04-etyka-badan-i-parafrazowanie-naukowe.md)
- **[Zbiory danych CSV i książka kodowa (`dane/README.md`)](dane/README.md):**
  - [`interwencja-wyobrazeniowa-fit.csv`](dane/interwencja-wyobrazeniowa-fit.csv) · [`lek-matematyczny-amas.csv`](dane/lek-matematyczny-amas.csv) · [`sen-stres-koncentracja.csv`](dane/sen-stres-koncentracja.csv) · [`covid-ryzyko-intencje.csv`](dane/covid-ryzyko-intencje.csv)

---

## Instrukcja uruchomienia lokalnego (dla prowadzących i kontrybutorów)

### 1. Uruchomienie portalu interaktywnego (Node.js 20+)

```bash
# Instalacja zależności
npm install

# Synchronizacja treści konspektu (./konspekt/*.qmd) i słownika (./SLOWNIK.md) oraz start serwera deweloperskiego
npm run dev

# Zbudowanie wersji produkcyjnej do katalogu dist/
npm run build
```

Skrypt `scripts/build-content.mjs` automatycznie przetwarza pliki źródłowe z katalogów `konspekt/`, `cwiczenia/`, `zasoby/sciagawka-dobor-testu-i-apa7.md`, `SLOWNIK.md` oraz `dane/*.csv` do plików danych portalu (`src/data/courseChapters.ts`, `src/data/glossaryTerms.ts`, `src/data/courseDatasets.ts` oraz `public/dane/`), dzięki czemu konspekt i aplikacja webowa korzystają zawsze z jednego źródła prawdy.

### 2. Renderowanie konspektu do pliku PDF / książki HTML (Quarto CLI)

Jeżeli posiadasz zainstalowane środowisko [Quarto](https://quarto.org/) (wersja 1.5+):

```bash
quarto render
```

Konfiguracja projektu znajduje się w pliku [`_quarto.yml`](_quarto.yml).

---

## Licencja i cytowanie

Materiały dydaktyczne opracowane w Centrum Badań nad Wspieraniem Podejmowania Decyzji (CRIDM), Uniwersytet SWPS we Wrocławiu. Kod aplikacji interaktywnych udostępniany na licencji Apache-2.0.

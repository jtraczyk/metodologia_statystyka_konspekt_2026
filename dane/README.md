# Zbiory danych dydaktycznych (`dane/`)

W tym katalogu znajdują się cztery ustandaryzowane zbiory danych w formacie CSV (kodowanie UTF-8, separator kolumn: przecinek `,`, separator dziesiętny w pliku surowym: kropka `.` — zgodnie z wymogami programów **jamovi**, **R** oraz **Python**). Zbiory te odpowiadają studiom przypadków omawianym na wykładach, w konspekcie oraz w zestawach ćwiczeń.

---

## 1. `interwencja-wyobrazeniowa-fit.csv` ($N = 120$)

Zbiór symulacyjny inspirowany randomizowanym badaniem kontrolowanym Solbrig i in. (2019) dotyczącym wpływu treningu wyobrażeń funkcjonalnych (*Functional Imagery Training*, FIT) na redukcję masy ciała (omawianym w [Module 01](../konspekt/01-nauka-a-wiedza-potoczna.qmd)).

| Nazwa zmiennej | Opis merytoryczny | Skala pomiarowa (wg Stevensa) | Wartości / jednostki |
| :--- | :--- | :--- | :--- |
| `id` | Identyfikator osoby badanej | Nominalna (etykieta) | `1`–`120` |
| `warunek` | Warunek badawczy (losowy przydział — randomizacja) | Nominalna (3 poziomy) | `fit_wyobrazenia` ($n = 40$), `aktywna_kontrola_mi` ($n = 40$), `brak_interwencji` ($n = 40$) |
| `wiek` | Wiek osoby badanej | Ilorazowa | lata |
| `plec` | Płeć deklarowana | Nominalna | `K`, `M` |
| `masa_poczatkowa_kg` | Masa ciała w pomiarze początkowym (pretest) | Ilorazowa | kg |
| `masa_po_6_mies_kg` | Masa ciała po 6 miesiącach (posttest) | Ilorazowa | kg |
| `redukcja_masy_kg` | Zmiana masy ciała (`masa_poczatkowa_kg - masa_po_6_mies_kg`) | Ilorazowa | kg (wartości dodatnie oznaczają spadek masy ciała) |
| `motywacja_wewnetrzna` | Nasilenie motywacji wewnętrznej po interwencji | Porządkowa / quasi-interwałowa | skala 1–7 |

**Proponowane analizy ćwiczeniowe:**
- Porównanie warunku `fit_wyobrazenia` z warunkiem pasywnym `brak_interwencji` za pomocą testu $t$ Welcha / Studenta dla prób niezależnych ($M_{\text{FIT}} = 4{,}50\text{ kg}$ vs $M_{\text{brak}} = 0{,}50\text{ kg}$; w teście Levene’a $p = 0{,}047$, stąd test $t$ Welcha $t(67{,}27) = 3{,}65$; $p < 0{,}001$; $d = 0{,}82$) oraz test $t$ dla prób zależnych *pretest–posttest*.
- Porównanie warunku `fit_wyobrazenia` z **aktywnym warunkiem kontrolnym** `aktywna_kontrola_mi` (rozmowa motywacyjna bez generowania wyobrażeń: $M_{\text{MI}} = 4{,}00\text{ kg}$, brak istotnej różnicy przy małej próbie: $p > 0{,}70$) — ilustracja roli aktywnej grupy kontrolnej oraz mocy statystycznej.

---

## 2. `lek-matematyczny-amas.csv` ($N = 100$)

Zbiór danych ilustrujący konceptualizację i operacjonalizację zmiennych w badaniach nad lękiem przed matematyką i efektywnością uczenia się statystyki ([Moduł 03](../konspekt/03-operacjonalizacja-pomiar-i-proba.qmd) oraz [Moduł 08](../konspekt/08-porownywanie-grup-test-t.qmd)).

| Nazwa zmiennej | Opis merytoryczny | Skala pomiarowa (wg Stevensa) | Wartości / jednostki |
| :--- | :--- | :--- | :--- |
| `id` | Identyfikator osoby badanej | Nominalna (etykieta) | `1`–`100` |
| `warunek_eksperymentalny` | Przydział losowy do warsztatu redukcji lęku przed statystyką | Nominalna (dychotomiczna) | `interwencja_redukcji_leku` ($n = 50$), `grupa_kontrolna` ($n = 50$) |
| `rok_studiow` | Rok studiów psychologicznych | Porządkowa | `1`, `2`, `3` |
| `lek_amas` | Wynik w Skróconej Skali Lęku przed Matematyką (AMAS) | Interwałowa (quasi-interwałowa) | suma punktów `9`–`45` |
| `czas_nauki_tygodniowo_h` | Średni tygodniowy czas nauki własnej | Ilorazowa | godziny |
| `samoocena_ses` | Wynik w Skali Samooceny Rosenberga (SES) | Interwałowa (quasi-interwałowa) | suma punktów `10`–`40` |
| `satysfakcja_swls` | Wynik w Skali Satysfakcji z Życia (SWLS) | Interwałowa (quasi-interwałowa) | suma punktów `5`–`35` |
| `wynik_testu_statystyka` | Wynik końcowego kolokwium ze statystyki | Ilorazowa / interwałowa | punkty `0`–`40` |

**Proponowane analizy ćwiczeniowe:**
- Statystyki opisowe ($M$, $SD$, $Me$, $IQR$, skośność, kurtoza) i wykresy skrzynkowe / wiolinowe.
- Weryfikacja hipotezy kierunkowej o ujemnym związku `lek_amas` z `wynik_testu_statystyka` (współczynnik korelacji $r$ Pearsona) oraz związku `samoocena_ses` z `satysfakcja_swls`.
- Test $t$ Studenta i test $t$ Welcha porównujący `wynik_testu_statystyka` między grupą interwencyjną a kontrolną wraz z wielkością efektu $d$ Cohena.

---

## 3. `sen-stres-koncentracja.csv` ($N = 150$)

Zbiór danych zaprojektowany do ćwiczenia różnicy między **korelacją zerowego rzędu (prostą)**, **korelacją cząstkową** oraz **korelacją semicząstkową ($sr$)** w obecności **zmiennej zakłócającej** ([Moduł 09](../konspekt/09-korelacja-i-wspolzmiennosc.qmd)).

| Nazwa zmiennej | Opis merytoryczny | Skala pomiarowa (wg Stevensa) | Wartości / jednostki |
| :--- | :--- | :--- | :--- |
| `id` | Identyfikator osoby badanej | Nominalna (etykieta) | `1`–`150` |
| `poziom_stresu_pss` | Odczuwany stres (zmienna zakłócająca $Z$) | Interwałowa | punkty `4`–`40` |
| `godziny_snu` | Średnia dobowa długość snu (predyktor $X$) | Ilorazowa | godziny |
| `koncentracja_uwagi_pkt` | Wynik komputerowego zadania koncentracji uwagi ($Y$) | Interwałowa / ilorazowa | punkty `0`–`100` |

**Proponowane analizy ćwiczeniowe:**
- Obliczenie korelacji prostej między `godziny_snu` a `koncentracja_uwagi_pkt` (silny pozorny związek dodatni wywołany wspólnym wpływem stresu).
- Obliczenie korelacji cząstkowej (po wyeliminowaniu wariancji `poziom_stresu_pss` z obu zmiennych) oraz korelacji semicząstkowej $sr$ i jej kwadratu $sr^2 = \Delta R^2$ w regresji hierarchicznej.

---

## 4. `covid-ryzyko-intencje.csv` ($N = 245$)

Zbiór danych odpowiadający przykładom regresji liniowej prostej, wielokrotnej i hierarchicznej z wykładu ([Moduł 10](../konspekt/10-regresja-liniowa-i-diagnostyka.qmd)). Parametry zbioru odwzorowują równania predykcyjne omawiane na zajęciach.

| Nazwa zmiennej | Opis merytoryczny | Skala pomiarowa (wg Stevensa) | Wartości / jednostki |
| :--- | :--- | :--- | :--- |
| `id` | Identyfikator osoby badanej | Nominalna (etykieta) | `1`–`245` |
| `ocena_ryzyka` | Subiektywna ocena ryzyka zakażenia (predyktor $X_1$) | Quasi-interwałowa | średnia ze skali `1`–`7` |
| `obawy_restrykcje` | Obawy dotyczące obostrzeń i restrykcji (predyktor $X_2$) | Quasi-interwałowa | średnia ze skali `1`–`7` |
| `intencje_behawioralne` | Deklarowane intencje zachowań profilaktycznych ($Y$) | Quasi-interwałowa | średnia ze skali `1`–`7` |

**Proponowane analizy ćwiczeniowe:**
- **Model 1 (regresja prosta):** $\hat{Y} = 4{,}25 + 0{,}45 \cdot \text{Ocena ryzyka}$ ($\beta = 0{,}39$; $F(1, 243) = 44{,}30$; $p < 0{,}001$; $R^2 = 0{,}15$).
- **Model 2 (regresja wielokrotna / hierarchiczna):** $\hat{Y} = 4{,}76 + 0{,}49 \cdot \text{Ocena ryzyka} - 0{,}16 \cdot \text{Obawy restrykcje}$ ($F(2, 242) = 31{,}95$; $R^2 = 0{,}21$; $\Delta R^2 = 0{,}055$) — ocena zmiany $\Delta R^2$, współczynników standaryzowanych $\beta$, czynnika rozdęcia wariancji ($VIF = 1{,}02$) oraz diagnostyki reszt (wykres Q–Q reszt, odległość Cooka $\max D_i = 0{,}06$).

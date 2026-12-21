# Ćwiczenie 3: Eksperymenty symulacyjne (test $t$, moc statystyczna, korelacja i regresja) oraz raportowanie APA 7

> **Powiązane moduły konspektu:** [Moduł 08 (Test $t$)](../konspekt/08-porownywanie-grup-test-t.qmd), [Moduł 09 (Korelacja)](../konspekt/09-korelacja-i-wspolzmiennosc.qmd), [Moduł 10 (Regresja)](../konspekt/10-regresja-liniowa-i-diagnostyka.qmd), [Moduł 11 (Wielkość efektu i moc)](../konspekt/11-wielkosc-efektu-moc-i-otwarta-nauka.qmd) oraz [Kompendium APA 7](../zasoby/sciagawka-dobor-testu-i-apa7.md)

---

## Część A. Trzy zadania badawcze w symulatorze porównania grup i mocy testu

Wykorzystaj **Laboratorium 5 (Porównanie dwóch średnich)** (lub pakiet **jamovi** / **R** na zbiorze [`dane/lek-matematyczny-amas.csv`](../dane/lek-matematyczny-amas.csv)), aby odpowiedzieć na trzy pytania problemowe:

### Zadanie A1. Wpływ liczebności próby ($n$) na wartość $p$ i precyzję estymacji
Załóżmy, że w populacji prawdziwa różnica między grupą eksperymentalną ($M_1 = 60$, $SD = 15$) a kontrolną ($M_2 = 55$, $SD = 15$) wynosi $5$ punktów, co odpowiada wielkości efektu $d = \frac{60 - 55}{15} \approx 0{,}33$.
1. Ustaw w symulatorze $d = 0{,}33$ oraz małą liczebność $n = 20$ osób na grupę ($N = 40$) przy $\alpha = 0{,}05$ (test dwustronny). Jaką moc statystyczną ($1 - \beta$) ma takie badanie? Wylosuj kilkukrotnie próbę empiryczną — jak często wynik osiąga $p < 0{,}05$?
2. Stopniowo zwiększaj liczebność grup do $n = 150$ na grupę ($N = 300$). Co dzieje się z szerokością rozkładów na skali wielkości efektu $d$, z mocą testu oraz z wartością $p$, mimo że prawdziwa wielkość efektu w populacji ($d = 0{,}33$) nie uległa zmianie?

<details>
<summary>Sprawdź rozwiązanie i wniosek metodologiczny</summary>

- Przy $d = 0{,}33$ i $n = 20$ na grupę moc dwustronnego testu $t$ wynosi zaledwie około **$17\%$** ($\beta \approx 83\%$). Oznacza to, że ponad 4 na 5 przeprowadzonych badań zakończy się wynikiem nieistotnym statystycznie ($p \ge 0{,}05$), prowadząc do błędnego wniosku, że interwencja „nie działa” (**błąd II rodzaju**).
- Zwiększenie liczebności do $n = 150$ na grupę redukuje błąd standardowy z $SE_d \approx 0{,}32$ do $SE_d \approx 0{,}12$, podnosząc moc statystyczną powyżej **$81\%$**. Sama wielkość efektu w populacji nie rośnie wraz z $N$ — rośnie wyłącznie nasza **precyzja pomiaru** (węższe przedziały ufności) i zdolność odróżnienia sygnału od szumu!
</details>

---

### Zadanie A2. Wpływ wariancji wewnątrzgrupowej ($SD$) na stosunek sygnału do szumu
Załóżmy stałą liczebność $n = 50$ osób w każdej grupie i stałą surową różnicę średnich $\bar{X}_1 - \bar{X}_2 = 6$ punktów. Porównaj sytuację, w której narzędzie pomiarowe jest wysoce rzetelne, a warunki ustandaryzowane ($SD = 8$), z sytuacją dużego szumu pomiarowego ($SD = 24$). Jak zmienia się nakładanie chmur punktów obu grup, wielkość efektu $d$ Cohena oraz moc testu?

<details>
<summary>Sprawdź rozwiązanie i wniosek metodologiczny</summary>

- Przy małym zróżnicowaniu wewnątrzgrupowym ($SD = 8$) różnica $6$ punktów przekłada się na duży efekt standaryzowany $d = \frac{6}{8} = 0{,}75$, co przy $n = 50$ daje bardzo wysoką moc (**ponad $96\%$**).
- Gdy wskutek słabej standaryzacji procedury lub nierzetelnego kwestionariusza odchylenie standardowe rośnie trzykrotnie ($SD = 24$), ta sama surowa różnica $6$ punktów kurczy się do małego efektu $d = \frac{6}{24} = 0{,}25$, chmury punktów obu grup niemal całkowicie się pokrywają, a moc spada do zaledwie **$\approx 24\%$**!
- **Wniosek praktyczny:** poprawa rzetelności narzędzia i standaryzacja procedury zwiększają moc badania bez konieczności kosztownego wielokrotnego powiększania próby!
</details>

---

### Zadanie A3. Istotność statystyczna bez znaczenia praktycznego
W **Laboratorium 5** ustaw bardzo małą wielkość efektu $d = 0{,}15$ (poniżej konwencjonalnego progu „małego efektu” $d = 0{,}20$). Sprawdź, jak dużej liczebności grup potrzebujesz, aby badanie z mocą $80\%$ regularnie wykazywało istotność statystyczną ($p < 0{,}05$).

<details>
<summary>Sprawdź rozwiązanie i wniosek metodologiczny</summary>

- Aby przy $d = 0{,}15$ osiągnąć moc $80\%$ ($\alpha = 0{,}05$, test dwustronny), potrzeba około **$n \approx 700$ osób na grupę** ($N \approx 1400$ łącznie; w suwaku symulatora już przy maksymalnym $n = 200$ widać wzrost prawdopodobieństwa uzyskania $p < 0{,}05$). W próbach liczących kilka tysięcy osób nawet znikome różnice ($d = 0{,}05$) dają $p < 0{,}01$ — dlatego w każdym raporcie APA obowiązkowo komentujemy **wielkość efektu** i jej praktyczną wagę, a nie samo $p$.
</details>

---

## Część B. Interpretacja i raportowanie tabeli regresji wielokrotnej w standardzie APA 7

Badacz przeanalizował w programie **jamovi** zbiór [`dane/covid-ryzyko-intencje.csv`](../dane/covid-ryzyko-intencje.csv) ($N = 245$), przewidując nasilenie intencji zachowań profilaktycznych ($Y$, skala 1–7) na podstawie subiektywnej oceny ryzyka ($X_1$, skala 1–7) oraz obaw dotyczących restrykcji ($X_2$, skala 1–7). Uzyskał następujące zestawienie parametrów dla pełnego modelu ($F(2, 242) = 31{,}95$; $p < 0{,}001$; $R^2 = 0{,}21$; skorygowane $R^2 = 0{,}20$; $VIF = 1{,}02$):

| Predyktor | $b$ | $SE$ | $\beta$ | $t$ | $p$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **(Stała)** | $4{,}76$ | $0{,}28$ | — | $17{,}20$ | $< 0{,}001$ |
| **Ocena ryzyka ($X_1$)** | $0{,}49$ | $0{,}07$ | $0{,}43$ | $7{,}40$ | $< 0{,}001$ |
| **Obawy przed restrykcjami ($X_2$)** | $-0{,}16$ | $0{,}04$ | $-0{,}24$ | $-4{,}09$ | $< 0{,}001$ |

**Polecenia:**
1. Oblicz przewidywaną wartość intencji behawioralnych ($\hat{Y}$) dla osoby, która ocenia ryzyko zakażenia na $5{,}0$, a obawy przed restrykcjami na $2{,}0$.
2. Który z dwóch predyktorów silniej wiąże się ze zmienną wyjaśnianą i na podstawie której kolumny tabeli można to rozstrzygnąć?
3. Zredaguj zwięzły, kompletny akapit raportujący powyższe wyniki zgodnie ze standardem APA 7 w języku polskim.

<details>
<summary>Sprawdź rozwiązanie i wzorcowy opis APA 7</summary>

1. **Predykcja punktowa:**
   $$\hat{Y} = 4{,}76 + 0{,}49 \cdot 5{,}0 + (-0{,}16) \cdot 2{,}0 = 4{,}76 + 2{,}45 - 0{,}32 = \mathbf{6{,}89}$$
2. **Porównanie siły predyktorów:** silniejszym predyktorem jest **ocena ryzyka** ($|\beta_1| = 0{,}43 > |\beta_2| = 0{,}24$). Porównania dokonujemy na podstawie wartości bezwzględnych **standaryzowanych współczynników regresji ($\beta$)** (a także korelacji semicząstkowych $sr$), ponieważ uniezależniają one ocenę od różnic w odchyleniach standardowych i jednostkach pomiaru obu predyktorów.
3. **Wzorcowy raport APA 7:**
   > W celu sprawdzenia, w jakim stopniu subiektywna ocena ryzyka zakażenia oraz obawy przed restrykcjami przewidują intencje zachowań profilaktycznych, przeprowadzono analizę regresji liniowej wielokrotnej metodą jednoczesnego wprowadzania predyktorów. Testowany model okazał się dobrze dopasowany do danych i istotny statystycznie, $F(2, 242) = 31{,}95$; $p < 0{,}001$, wyjaśniając około $21\%$ wariancji intencji profilaktycznych ($R^2 = 0{,}21$; skorygowane $R^2 = 0{,}20$). Nie stwierdzono problemu współliniowości predyktorów ($VIF = 1{,}02$). Silniejszym, dodatnim predyktorem intencji zachowań profilaktycznych była ocena ryzyka ($b = 0{,}49$; $SE = 0{,}07$; $\beta = 0{,}43$; $t = 7{,}40$; $p < 0{,}001$) — przy stałym poziomie obaw przed restrykcjami wzrost oceny ryzyka o 1 punkt wiązał się ze wzrostem przewidywanych intencji o $0{,}49$ punktu. Obawy przed restrykcjami stanowiły istotny predyktor ujemny ($b = -0{,}16$; $SE = 0{,}04$; $\beta = -0{,}24$; $t = -4{,}09$; $p < 0{,}001$).
</details>

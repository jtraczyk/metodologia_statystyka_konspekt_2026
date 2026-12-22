# Kompendium: Dobór testu statystycznego i raportowanie wyników wg standardu APA 7 (w języku polskim)

Niniejsze zestawienie stanowi podręczny przewodnik do samodzielnego prowadzenia analiz statystycznych (w pakiecie **jamovi**, **R** lub **Python**) oraz poprawnego opisywania wyników badań psychologicznych.

---

## 1. Algorytm wyboru miary opisu i testu statystycznego

### Krok 1: Określ skalę pomiarową i kształt rozkładu (statystyka opisowa)

| Poziom pomiaru zmiennej | Rozkład / warunki | Miara tendencji centralnej | Miara dyspersji (zróżnicowania) | Zalecana wizualizacja |
| :--- | :--- | :--- | :--- | :--- |
| **Nominalna** | Dowolny (kategorie) | Dominanta ($Mo$, moda) | Liczebności ($n$) i częstości procentowe ($\%$) | Wykres słupkowy częstości |
| **Porządkowa** | Dowolny (rangi) | Mediana ($Me$), ew. dominanta | Rozstęp międzykwartylowy ($IQR$) | Wykres skrzynkowy, wykres skumulowanych procentów |
| **Ilościowa** *(interwałowa / ilorazowa)* | **Asymetryczny (skośny)** lub obecne silne wartości odstające | Mediana ($Me$) | Rozstęp międzykwartylowy ($IQR$) | Wykres skrzynkowy + wykres wiolinowy + punkty z losowym rozproszeniem (*jitter*) |
| **Ilościowa** *(interwałowa / ilorazowa)* | **Zbliżony do normalnego** (brak silnej asymetrii) | Średnia arytmetyczna ($M$) | Odchylenie standardowe ($SD$) *(oraz $CV$, gdy porównujemy różne skale)* | Histogram z gęstością, wykres wiolinowy z 95% $CI$ i punktami surowymi |

---

### Krok 2: Dobierz test wnioskowania statystycznego do pytania badawczego

| Cel analizy / plan badawczy | Skala zmiennej zależnej (kryterialnej) | Test parametryczny *(założenia spełnione)* | Alternatywa odporna / nieparametryczna *(naruszenie normalności reszt, mała próba lub skala porządkowa)* | Miara wielkości efektu |
| :--- | :--- | :--- | :--- | :--- |
| **Porównanie 2 grup niezależnych** *(plan międzygrupowy)* | Ilościowa / porządkowa | **Test $t$ Studenta** dla prób niezależnych *(gdy wariancje równe)* | **Test $t$ Welcha** *(gdy naruszona homogeniczność wariancji w teście Levene’a — rekomendowany domyślnie!)*;<br>**Test $U$ Manna-Whitneya** *(silna skośność / skala porządkowa)* | $d$ Cohena *(lub $g$ Hedgesa dla $N < 20$)*; korelacja rangowo-dwuseryjna $r_{rb}$ |
| **Porównanie 2 pomiarów zależnych** *(pretest–posttest / dobór wiązany)* | Ilościowa / porządkowa | **Test $t$ Studenta** dla prób zależnych | **Test znaków rangowanych Wilcoxona** | $d_z$ Cohena; korelacja rangowo-dwuseryjna |
| **Związek między 2 zmiennymi ciągłymi / porządkowymi** | Ilościowa / porządkowa | **Współczynnik korelacji $r$ Pearsona** *(związek liniowy, brak obserwacji odstających)* | **Współczynnik $\rho$ ($r_s$) Spearmana** lub **$\tau$ Kendalla** *(dane porządkowe, relacja monotoniczna lub wartości odstające)* | $r$ oraz współczynnik determinacji $R^2 = r^2$ |
| **Związek między 2 zmiennymi kategorialnymi** | Nominalna (tabela krzyżowa) | — | **Test niezależności $\chi^2$ (chi-kwadrat)** *(przy małych liczebnościach oczekiwanych $< 5$: dokładny test Fishera)* | $V$ Craméra lub współczynnik $\phi$ (dla tabel $2 \times 2$) |
| **Predykcja zmiennej ilościowej przez 1 lub więcej predyktorów** | Ilościowa | **Regresja liniowa prosta / wielokrotna / hierarchiczna (MNK)** | Modele odporne (*robust regression*), błędy standardowe odporne na heteroskedastyczność (HC3), bootstrap przedziałów ufności | $R^2$, skorygowane $R^2$, przyrost $\Delta R^2$, standaryzowane $\beta$, kwadrat korelacji semicząstkowej $sr^2$ |

---

## 2. Zasady formatowania statystyk wg APA 7 (adaptacja polska)

1. **Kursywa dla symboli łacińskich:** wszystkie łacińskie symbole statystyczne zapisujemy kursywą: $M$, $SD$, $Me$, $IQR$, $SE$, $N$ (cała próba), $n$ (podgrupa), $t$, $F$, $p$, $r$, $R^2$, $b$, $d$.
2. **Brak kursywy dla liter greckich i skrótów wieloliterowych niewynikających ze zmiennych:** litery greckie ($\alpha$, $\beta$, $\chi^2$, $\rho$, $\tau$, $\mu$, $\sigma$) oraz oznaczenie przedziału ufności (`95% CI`) i `VIF` zapisujemy czcionką prostą (antykwą).
3. **Dokładność zaokrąglania:**
   - Średnie ($M$), odchylenia standardowe ($SD$), statystyki testowe ($t$, $F$, $\chi^2$), współczynniki korelacji ($r$), regresji ($b$, $\beta$) i wielkości efektu ($d$): **do 2 miejsc po przecinku**.
   - Wartości $p$: **do 3 miejsc po przecinku** (np. $p = 0{,}024$, $p = 0{,}731$). Nigdy nie zapisujemy `p = 0,000` — gdy wartość jest mniejsza niż jedna tysięczna, piszemy **$p < 0{,}001$**.
4. **Separator dziesiętny:**
   - W tekstach i tabelach sporządzanych w języku polskim stosujemy **przecinek** (np. $M = 4{,}50$; $p = 0{,}020$).
   - *Wskazówka do czytania literatury anglojęzycznej i wyjść z programów:* w oryginalnym standardzie anglojęzycznym APA 7 stosuje się kropkę i pomija zero wiodące przed wielkościami ograniczonymi do przedziału $[-1, 1]$ (np. `r = .42, p = .020, p < .001`). W pracach po polsku zachowujemy zero wiodące z przecinkiem (`r = 0,42; p = 0,020; p < 0,001`), dbając o pełną konsekwencję w całym dokumencie.
5. **Kompletność raportu badawczego (4 kluczowe elementy):** każdy opis wyniku musi zawierać: **(a)** statystyki opisowe dla grup/zmiennych ($M$, $SD$), **(b)** statystykę testową ze stopniami swobody i dokładną wartością $p$, **(c)** miarę **wielkości efektu** wraz z **95% przedziałem ufności**, **(d)** merytoryczną interpretację psychologiczną odniesioną do hipotezy.

---

## 3. Gotowe wzorce zdań do raportowania wyników

### Test $t$ Welcha / Studenta dla prób niezależnych
> Test $t$ Welcha dla prób niezależnych (z uwagi na niejednorodność wariancji w teście Levene’a, $p = 0{,}047$) wykazał, że uczestnicy treningu wyobrażeń funkcjonalnych uzyskali istotnie większą redukcję masy ciała ($M = 4{,}50\text{ kg}$; $SD = 5{,}80$) niż osoby z grupy bez interwencji ($M = 0{,}50\text{ kg}$; $SD = 3{,}80$), $t(67{,}27) = 3{,}65$; $p < 0{,}001$; $d = 0{,}82$; 95% CI $[0{,}36;\; 1{,}27]$. Wielkość efektu była duża.

### Brak podstaw do odrzucenia $H_0$
> Porównanie grupy poddanej treningowi wyobrażeń funkcjonalnych ($M = 4{,}50\text{ kg}$; $SD = 5{,}80$) z aktywną grupą kontrolną prowadzącą rozmowę motywacyjną ($M = 4{,}00\text{ kg}$; $SD = 6{,}90$) nie wykazało istotnej statystycznie różnicy w redukcji masy ciała po 6 miesiącach, $t(78) = 0{,}35$; $p = 0{,}727$; $d = 0{,}08$; 95% CI $[-0{,}36;\; 0{,}52]$.

### Korelacja liniowa $r$ Pearsona
> Analiza korelacji $r$ Pearsona wykazała silny, ujemny i istotny statystycznie związek między lękiem przed matematyką mierzonym skalą AMAS ($M = 22{,}47$; $SD = 6{,}99$) a wynikiem kolokwium ze statystyki ($M = 26{,}58$; $SD = 6{,}31$), $r(98) = -0{,}65$; $p < 0{,}001$; 95% CI $[-0{,}75;\; -0{,}52]$. Lęk przed matematyką dzielił z wynikiem testu około $42\%$ wspólnej wariancji ($R^2 = 0{,}42$).

### Test niezależności $\chi^2$
> Test niezależności $\chi^2$ ujawnił istotny związek między rodzajem bodźca afektywnego (pocałunek vs gotówka) a wyborem opcji przy niskim prawdopodobieństwie ($1\%$ vs $100\%$), $\chi^2(1, N = 40) = 4{,}91$; $p = 0{,}027$; $V = 0{,}35$.

### Regresja liniowa wielokrotna i hierarchiczna
> Przeprowadzono hierarchiczną analizę regresji liniowej, w której zmienną wyjaśnianą były intencje zachowań profilaktycznych. W pierwszym kroku wprowadzono ocenę ryzyka, uzyskując model istotny statystycznie, $F(1, 243) = 44{,}30$; $p < 0{,}001$; $R^2 = 0{,}15$. W drugim kroku dołączono obawy przed restrykcjami, co istotnie zwiększyło odsetek wyjaśnionej wariancji o $\Delta R^2 = 0{,}055$, $\Delta F(1, 242) = 16{,}73$; $p < 0{,}001$ (cały model: $F(2, 242) = 31{,}95$; $p < 0{,}001$; $R^2 = 0{,}21$; skorygowane $R^2 = 0{,}20$). Wyższa ocena ryzyka wiązała się z silniejszymi intencjami profilaktycznymi ($b = 0{,}49$; $SE = 0{,}07$; $\beta = 0{,}43$; $t = 7{,}40$; $p < 0{,}001$; $sr^2 = 0{,}18$), natomiast silniejsze obawy przed restrykcjami przewidywały niższy poziom intencji ($b = -0{,}16$; $SE = 0{,}04$; $\beta = -0{,}24$; $t = -4{,}09$; $p < 0{,}001$; $sr^2 = 0{,}055$). Współliniowość predyktorów nie stanowiła zagrożenia ($VIF = 1{,}02$).

### Szablony tekstowe do szybkiego skopiowania do edytora tekstu

```text
Test t:    t(df) = X,XX; p = 0,XXX; d = X,XX; 95% CI [X,XX; X,XX]
Korelacja: r(df) = 0,XX; p = 0,XXX; 95% CI [0,XX; 0,XX]
Chi-kw.:   χ²(df, N = XXX) = X,XX; p = 0,XXX; V = 0,XX
Regresja:  F(df1, df2) = X,XX; p < 0,001; R² = 0,XX; skoryg. R² = 0,XX
Predyktor: b = X,XX; SE = 0,XX; β = 0,XX; t = X,XX; p = 0,XXX; sr² = 0,XX
```

---

## 4. Sześć najczęstszych błędów w pracach zaliczeniowych (lista kontrolna przed oddaniem raportu)

1. **Zapis `p = 0,000` lub `p < 0,000`:** prawdopodobieństwo w rozkładzie ciągłym nigdy nie wynosi dokładnie zero! Gdy program (np. jamovi) wyświetla `< .001` lub `0.000`, zawsze zapisujemy **`p < 0,001`**.
2. **Podanie samej wartości $p$ bez statystyki testowej i stopni swobody:** zapis *(p < 0,05)* bez wartości $t(df)$, $F(df_1, df_2)$ lub $r(df)$ jest w standardzie APA 7 niekompletny.
3. **Brak statystyk opisowych grup ($M$ i $SD$ lub $Me$ i $IQR$):** czytelnik musi wiedzieć, w którą stronę i o ile różniły się grupy w naturalnych jednostkach skali, a nie tylko że „różnica była istotna”.
4. **Pominięcie wielkości efektu ($d$ Cohena, $R^2$, $V$ Craméra) i $95\%$ przedziału ufności:** istotność statystyczna nie oznacza automatycznie dużego efektu praktycznego.
5. **Mieszanie kropek i przecinków dziesiętnych w jednym tekście:** w raporcie pisanym po polsku konsekwentnie stosujemy przecinek dziesiętny i średnik jako separator kolejnych statystyk (np. $M = 27{,}53$; $SD = 6{,}26$).
6. **Sformułowanie „potwierdziliśmy hipotezę zerową” przy $p \ge 0{,}05$:** poprawny wniosek brzmi *„nie stwierdzono istotnej statystycznie różnicy / brak podstaw do odrzucenia hipotezy zerowej”*.

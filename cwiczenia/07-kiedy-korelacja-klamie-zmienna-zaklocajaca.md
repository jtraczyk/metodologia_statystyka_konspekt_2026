# Ćwiczenie 7: Kiedy korelacja wprowadza w błąd? Zmienna zakłócająca, korelacja cząstkowa i nieliniowość

> **Powiązany moduł konspektu:** [Moduł 09 — Korelacja i współzmienność](../konspekt/09-korelacja-i-wspolzmiennosc.qmd) · **Zbiór danych:** [`dane/sen-stres-koncentracja.csv`](../dane/sen-stres-koncentracja.csv) ($N = 150$) · **Symulator:** Laboratorium 6

---

## Część A. Śledztwo na danych: korelacja zerowego rzędu kontra cząstkowa i semicząstkowa ($sr$)

Badacz psychologii zdrowia zebrał dane od $N = 150$ osób pracujących umysłowo (zbiór [`dane/sen-stres-koncentracja.csv`](../dane/sen-stres-koncentracja.csv)), mierząc średnią dobową długość snu ($X$: $M = 7{,}00\text{ h}$; $SD = 1{,}10$), wynik komputerowego zadania koncentracji uwagi ($Y$: $M = 64{,}93\text{ pkt}$; $SD = 11{,}76$) oraz nasilenie stresu w Skali Odczuwanego Stresu PSS ($Z$: $M = 20{,}00\text{ pkt}$; $SD = 6{,}50$).

W pakiecie **jamovi** uzyskano następujące współczynniki korelacji liniowej $r$ Pearsona:
- Długość snu ($X$) $\times$ Koncentracja uwagi ($Y$): **$r = 0{,}54$** ($p < 0{,}001$)
- Długość snu ($X$) $\times$ Odczuwany stres ($Z$): **$r = -0{,}65$** ($p < 0{,}001$)
- Koncentracja uwagi ($Y$) $\times$ Odczuwany stres ($Z$): **$r = -0{,}58$** ($p < 0{,}001$)

**Polecenia:**
1. Jaki odsetek wariancji koncentracji uwagi wydaje się wyjaśniać długość snu na podstawie samej korelacji zerowego rzędu ($r_{XY} = 0{,}54$) i dlaczego taki wniosek jest zawyżony?
2. Korzystając ze wzorów analitycznych (lub otwierając plik [`dane/sen-stres-koncentracja.csv`](../dane/sen-stres-koncentracja.csv) w programie **jamovi**: *Regression → Partial Correlation*), wyznacz **korelację cząstkową ($r_{XY \cdot Z}$)** oraz **korelację semicząstkową ($sr$)** między snem a koncentracją przy kontroli stresu. Podaj właściwą liczbę stopni swobody $df$!
3. Wyjaśnij różnicę interpretacyjną między $r_{XY \cdot Z}^2$ a $sr^2$ oraz zredaguj opis wyników zgodnie ze standardem APA 7.

<details>
<summary>Sprawdź obliczenia krok po kroku i wzorcowy raport APA 7</summary>

1. **Pozorna siła korelacji zerowego rzędu:**
   Kwadrat korelacji prostej daje $R^2 = 0{,}54^2 = 0{,}292$ (dokładnie z surowych danych $29{,}6\%$). Wniosek ten jest jednak silnie zawyżony przez **zmienną zakłócającą — odczuwany stres ($Z$)**, który jednocześnie skraca sen ($r_{XZ} = -0{,}65$) oraz pogarsza sprawność koncentracji ($r_{YZ} = -0{,}58$).

2. **Obliczenie korelacji cząstkowej i semicząstkowej:**
   Licznik obu wzorów jest wspólny:
   $$r_{XY} - r_{XZ}\cdot r_{YZ} = 0{,}54 - (-0{,}65)\cdot(-0{,}58) = 0{,}54 - 0{,}377 = \mathbf{0{,}163}$$
   - **Korelacja cząstkowa ($r_{XY \cdot Z}$)** — oczyszcza z wpływu stresu **obie zmienne** ($X$ oraz $Y$):
     $$r_{XY \cdot Z} = \frac{0{,}163}{\sqrt{(1 - (-0{,}65)^2)(1 - (-0{,}58)^2)}} = \frac{0{,}163}{\sqrt{0{,}5775 \cdot 0{,}6636}} = \frac{0{,}163}{0{,}619} \approx \mathbf{0{,}27}$$
     Liczba stopni swobody przy jednej zmiennej kontrolnej wynosi **$df = N - 3 = 150 - 3 = 147$**!
   - **Korelacja semicząstkowa ($sr$)** — oczyszcza ze stresu **wyłącznie predyktor snu ($X$)**, odnosząc go do całkowitej wariancji koncentracji ($Y$):
     $$sr = \frac{0{,}163}{\sqrt{1 - (-0{,}65)^2}} = \frac{0{,}163}{\sqrt{0{,}5775}} = \frac{0{,}163}{0{,}760} \approx \mathbf{0{,}22}$$

3. **Różnica między $r_{XY \cdot Z}^2$ a $sr^2$ oraz raport APA 7:**
   - $sr^2 = 0{,}22^2 = \mathbf{0{,}048}$ ($4{,}8\%$) to **unikalny przyrost wyjaśnionej wariancji ($\Delta R^2$)** całkowitej zmienności koncentracji wnoszony przez sen ponad to, co tłumaczy sam stres (sześciokrotnie mniej niż sugerowało surowe $29{,}6\%$!). Natomiast $r_{XY \cdot Z}^2 = 0{,}27^2 = 7{,}3\%$ mówi, jaką część *pozostałej (niezależnej od stresu)* wariancji koncentracji tłumaczy oczyszczony ze stresu czas snu.
   - **Wzorcowy opis APA 7:**
     > Analiza korelacji zerowego rzędu $r$ Pearsona wykazała silny dodatni związek między długością snu a koncentracją uwagi, $r(148) = 0{,}54$; $p < 0{,}001$. Z uwagi na istotne ujemne powiązanie odczuwanego stresu zarówno z długością snu ($r(148) = -0{,}65$; $p < 0{,}001$), jak i z koncentracją uwagi ($r(148) = -0{,}58$; $p < 0{,}001$), przeprowadzono kontrolę statystyczną poziomu stresu. Korelacja cząstkowa obniżyła się do poziomu umiarkowanie słabego, lecz pozostała istotna statystycznie, $r_{\text{cząstk.}}(147) = 0{,}27$; $p < 0{,}001$. Analiza korelacji semicząstkowej ($sr = 0{,}22$) ujawniła, że unikalny udział długości snu w wyjaśnianiu całkowitej wariancji koncentracji uwagi ponad wpływ stresu wynosi około $4{,}8\%$ ($\Delta R^2 = 0{,}05$).
</details>

---

## Część B. Trzy pułapki współczynnika $r$ Pearsona — diagnoza wykresów rozrzutu

Wyjaśnij, dlaczego w każdym z trzech poniższych przypadków oparcie się wyłącznie na liczbowej wartości współczynnika $r$ Pearsona (bez narysowania wykresu rozrzutu!) prowadzi do całkowicie błędnego wniosku:

1. **Przypadek 1 (Prawo Yerkesa-Dodsona):** Badacz mierzy pobudzenie fizjologiczne zawodników przed startem (od skrajnej senności po panikę) oraz poziom wykonania zadania zręcznościowego. Program statystyczny zwraca wynik: $r(118) = 0{,}02$; $p = 0{,}829$. Badacz pisze: *„Poziom pobudzenia nie ma żadnego związku ze sprawnością działania”*.
2. **Przypadek 2 (Selekcja elitarna):** Komisja rekrutacyjna oblicza korelację między wynikiem egzaminu wstępnego ze zdolności analitycznych a średnią ocen po I roku studiów wyłącznie wśród $n = 35$ przyjętych laureatów stypendium rektora (wszyscy uzyskali na egzaminie wstępnym od $96$ do $100$ pkt na $100$). Uzyskano $r(33) = 0{,}09$; $p = 0{,}607$, na podstawie czego komisja uznaje test wstępny za bezużyteczny predyktor sukcesu akademickiego.
3. **Przypadek 3 (Pojedynczy błąd zapisu w małej próbie — sprawdź w Laboratorium 6):** W próbie $N = 20$ pacjentów korelacja czasu terapii z poprawą nastroju wynosi $r = 0{,}05$, jednak u jednej osoby omyłkowo wpisano w arkuszu `99` zamiast `9` zarówno w kolumnie $X$, jak i $Y$, co podniosło wydruk do $r(18) = 0{,}78$; $p < 0{,}001$.

<details>
<summary>Sprawdź diagnozę wszystkich trzech pułapek</summary>

1. **Pułapka nieliniowości (relacja krzywoliniowa w kształcie odwróconego „U”):**
   Współczynnik $r$ Pearsona mierzy **wyłącznie siłę związku liniowego**! Zgodnie z prawem Yerkesa-Dodsona najwyższą sprawność zapewnia umiarkowane pobudzenie, a zarówno zbyt niskie, jak i zbyt wysokie pobudzenie obniża wynik. Symetryczna parabola ($\cap$) daje nachylenie prostej bliskie zeru ($r \approx 0$), mimo silnej, deterministycznej zależności nieliniowej!
2. **Pułapka zawężenia zakresu zmienności (ang. *restriction of range*):**
   Obcięcie próby wyłącznie do wąskiego wycinka skali ($96\text{–}100\text{ pkt}$) sztucznie redukuje wariancję predyktora $X$, przez co chmura punktów traci wydłużony kształt i korelacja gwałtownie spada w pobliże zera — mimo że w pełnej populacji wszystkich kandydatów ($0\text{–}100\text{ pkt}$) związek liniowy mógł wynosić np. $r = 0{,}60$!
3. **Pułapka skrajnej wartości odstającej (ang. *outlier*):**
   Ponieważ $r$ Pearsona opiera się na iloczynach odchyleń od średnich $(x_i - \bar{x})(y_i - \bar{y})$, pojedynczy daleki punkt w małej próbie całkowicie dominuje sumę iloczynów i sztucznie wytwarza „silną korelację” z chmury szumu. Wizualizacja na wykresie rozrzutu oraz kontrolne sprawdzenie rangowego współczynnika **$\rho$ Spearmana** natychmiast ujawniają artefakt.
</details>

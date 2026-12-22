# Ćwiczenie 6: Pięć mitów o wartości $p$, błędzie standardowym ($SE$) i 95% przedziale ufności

> **Powiązane moduły konspektu:** [Moduł 04 — Statystyka opisowa i wizualizacja](../konspekt/04-statystyka-opisowa-i-wizualizacja.qmd) oraz [Moduł 05 — Rozkład z próby, CTG i przedziały ufności](../konspekt/05-rozklad-z-proby-ctg-i-przedzialy-ufnosci.qmd) · **Symulatory:** Laboratorium 2 i Laboratorium 4

---

## Część A. Korekta pięciu klasycznych błędów interpretacyjnych wokół NHST i $95\%$ CI

W badaniu jakości snu przeprowadzonym na losowej próbie $n = 36$ studentów psychologii w okresie sesji egzaminacyjnej uzyskano średni wynik w kwestionariuszu zaburzeń snu równy $M = 24{,}00\text{ pkt}$ przy odchyleniu standardowym $SD = 9{,}00\text{ pkt}$. Średnia w populacji ogólnej młodych dorosłych poza sesją wynosi $\mu_0 = 21{,}00\text{ pkt}$.

Badacz obliczył błąd standardowy średniej $SE = \frac{9{,}00}{\sqrt{36}} = 1{,}50\text{ pkt}$, wyznaczył $95\%$ przedział ufności dla średniej: **$95\%\text{ CI } [20{,}95;\; 27{,}05]$**, a w dwustronnym teście $t$ dla jednej próby (weryfikującym $H_0\colon \mu = 21{,}00$) otrzymał wynik: **$t(35) = 2{,}00$; $p = 0{,}053$; $d = 0{,}33$**.

Podczas seminarium licencjackiego pięcioro studentów zaproponowało poniższe interpretacje tego wyniku. **Każda z nich zawiera poważny błąd metodologiczny.** Wyjaśnij, na czym polega błąd w każdym zdaniu, i sformułuj wersję poprawną.

1. *„Wartość $p = 0{,}053$ oznacza, że hipoteza zerowa $H_0$ jest prawdziwa z prawdopodobieństwem $5{,}3\%$, natomiast z prawdopodobieństwem $94{,}7\%$ sesja egzaminacyjna rzeczywiście pogarsza sen.”*
2. *„Ponieważ $p = 0{,}053 > 0{,}05$, wynik jest nieistotny statystycznie — udowodniliśmy zatem, że sesja egzaminacyjna nie ma żadnego wpływu na zaburzenia snu ($\mu = 21{,}00$).”*
3. *„Przedział ufności $[20{,}95;\; 27{,}05]$ informuje nas, że $95\%$ przebadanych studentów uzyskało wynik indywidualny pomiędzy $20{,}95$ a $27{,}05$ punktu.”*
4. *„Prawdziwa średnia populacyjna $\mu$ przemieszcza się losowo i przez $95\%$ czasu znajduje się wewnątrz odcinka od $20{,}95$ do $27{,}05$.”*
5. *„Gdyby niezależny zespół powtórzył identyczne badanie na kolejnej losowej próbie $n = 36$ studentów z tej samej populacji, to z prawdopodobieństwem $95\%$ uzyska niemal identyczną wartość $p \approx 0{,}053$.”*

<details>
<summary>Sprawdź diagnozę wszystkich pięciu mitów i poprawne sformułowania</summary>

1. **Mit 1 — Złudzenie odwrotnego prawdopodobieństwa (*inverse probability fallacy*):**
   - *Na czym polega błąd:* student pomylił prawdopodobieństwo warunkowe danych przy założeniu prawdziwości $H_0$, czyli $P(\text{dane lub bardziej skrajne} \mid H_0)$, z prawdopodobieństwem prawdziwości samej hipotezy $P(H_0 \mid \text{dane})$. W klasycznym ujęciu częstościowym $H_0$ jest albo w $100\%$ prawdziwa, albo w $100\%$ fałszywa — wartość $p$ nie wyznacza prawdopodobieństwa prawdziwości hipotezy!
   - *Poprawna interpretacja:* **Gdyby w populacji studentów w trakcie sesji średnia wynosiła dokładnie $\mu = 21{,}00\text{ pkt}$ (czyli gdyby $H_0$ była prawdziwa)**, to prawdopodobieństwo wylosowania próby o średniej różniącej się od $21{,}00$ o co najmniej $3{,}00$ punkty (w którąkolwiek stronę) wynosiłoby $5{,}3\%$.

2. **Mit 2 — Utożsamianie braku odrzucenia $H_0$ z dowodem prawdziwości $H_0$:**
   - *Na czym polega błąd:** „brak dowodu na istnienie efektu nie jest dowodem na brak efektu”* (*absence of evidence is not evidence of absence*). Próba $n = 36$ ma przy umiarkowanie małym efekcie ($d = 0{,}33$) bardzo niską **moc statystyczną** (zaledwie ok. $49\%$), więc ryzyko **błędu II rodzaju ($\beta$)** przekracza $50\%$. Co więcej, $95\%$ przedział ufności $[20{,}95;\; 27{,}05]$ jest zgodny nawet z dużym wzrostem zaburzeń snu (aż o $+6$ pkt powyżej normy!).
   - *Poprawna interpretacja:* przy przyjętym progu $\alpha = 0{,}05$ zebrane dane nie dostarczyły wystarczających podstaw do odrzucenia $H_0$, jednak wynik nie dowodzi braku efektu — badanie charakteryzowało się niewystarczającą mocą statystyczną dla efektu rzędu $d = 0{,}33$.

3. **Mit 3 — Mylenie przedziału ufności dla średniej ($SE$) z rozrzutem wyników indywidualnych ($SD$):**
   - *Na czym polega błąd:* przedział ufności budujemy wokół **średniej z próby** przy użyciu błędu standardowego średniej ($SE = 1{,}50$), a nie odchylenia standardowego pojedynczych osób ($SD = 9{,}00$). Przy rozkładzie zbliżonym do normalnego środkowe $95\%$ indywidualnych wyników studentów leży w zupełnie innym, sześciokrotnie szerszym przedziale: $M \pm 1{,}96 \cdot SD \approx [6{,}36;\; 41{,}64]\text{ pkt}$!
   - *Poprawna interpretacja:* przedział $[20{,}95;\; 27{,}05]$ opisuje niepewność oszacowania **średniej populacyjnej $\mu$**, a nie przedział zmienności pojedynczych badanych.

4. **Mit 4 — Traktowanie stałego parametru populacji $\mu$ jako zmiennej losowej:**
   - *Na czym polega błąd:* w statystyce częstościowej prawdziwy parametr populacji $\mu$ jest **stałą (choć nieznaną) liczbą**. Po obliczeniu konkretnego przedziału $[20{,}95;\; 27{,}05]$ parametr $\mu$ albo już w nim leży, albo nie.
   - *Poprawna interpretacja:* „95% ufności” to długookresowa cecha **procedury estymacji** — gdybyśmy wielokrotnie pobierali niezależne próby losowe $n = 36$ i dla każdej konstruowali przedział tą metodą, około **$95\%$ tak wyznaczonych przedziałów pokryłoby stały parametr $\mu$** *(sprawdź to na żywo w **Laboratorium 4**!)*. Zauważ też ścisłą zgodność z testem dwustronnym: ponieważ wartość $\mu_0 = 21{,}00$ znalazła się minimalnie wewnątrz $95\%\text{ CI } [20{,}95;\; 27{,}05]$, wartość $p = 0{,}053$ musiała przekroczyć próg $0{,}05$.

5. **Mit 5 — Złudzenie replikacyjności wartości $p$ (ignorowanie „tańca wartości $p$”):**
   - *Na czym polega błąd:* wartość $p$ wykazuje ogromną zmienność próbową między replikacjami. Jeśli prawdziwy efekt w populacji wynosi $d = 0{,}33$ (czyli moc dla $n = 36$ wynosi ok. $49\%$), to w kolejnym identycznym badaniu wartość $p$ z niemal równym prawdopodobieństwem spadnie poniżej $0{,}05$ (np. $p = 0{,}008$), jak i przekroczy $0{,}20$ lub $0{,}40$!
   - *Poprawna interpretacja:* pojedyncza wartość $p$ tuż przy progu $0{,}05$ jest bardzo niestabilnym wskaźnikiem — rzetelna replikacja wymaga zaplanowania znacznie większej liczebności próby na podstawie analizy mocy *a priori* (dla $d = 0{,}33$ i mocy $80\%$ w teście dla jednej próby potrzeba co najmniej $n = 75$ osób).
</details>

---

## Część B. Zagadka wizualna z artykułu naukowego: wąsy $\pm 1\text{ SD}$ kontra $\pm 1\text{ SE}$

W artykule opisującym skuteczność nowego treningu pamięci roboczej ($n = 100$ osób w grupie treningowej oraz $n = 100$ w grupie kontrolnej) zamieszczono wykres słupkowy z bardzo krótkimi „wąsami błędów”:
- Grupa treningowa: $M_1 = 53{,}0\text{ pkt}$, wąsy na wykresie sięgają od $51{,}5$ do $54{,}5\text{ pkt}$.
- Grupa kontrolna: $M_2 = 50{,}0\text{ pkt}$, wąsy na wykresie sięgają od $48{,}5$ do $51{,}5\text{ pkt}$.

W podpisie ryciny drobnym drukiem zaznaczono: *„Słupki błędów przedstawiają $\pm 1\text{ SE}$”*. Czytelnik patrzący na niemal nienakładające się wąsy nabiera przekonania, że niemal każdy uczestnik po treningu wypadł lepiej niż osoby z grupy kontrolnej, a efekt interwencji jest ogromny.

**Polecenia (możesz wspomóc się Laboratorium 2 i Laboratorium 5):**
1. Oblicz rzeczywiste **odchylenie standardowe wyników indywidualnych ($SD$)** w każdej grupie.
2. Oblicz standaryzowaną **wielkość efektu $d$ Cohena** dla różnicy między grupami i oceń jej siłę.
3. Wyjaśnij, dlaczego raportowanie samych wąsów $\pm 1\text{ SE}$ bez pokazania rozkładu surowych danych bywa mylące dla odbiorców.

<details>
<summary>Sprawdź obliczenia i wyjaśnienie metodologiczne</summary>

1. **Odtworzenie odchylenia standardowego próby ($SD$):**
   Skoro przy $n = 100$ długość pojedynczego ramienia błędu standardowego wynosi $SE = 54{,}5 - 53{,}0 = 1{,}5\text{ pkt}$, to ze wzoru $SE = \frac{SD}{\sqrt{n}}$ otrzymujemy:
   $$SD = SE \cdot \sqrt{n} = 1{,}5 \cdot \sqrt{100} = 1{,}5 \cdot 10 = \mathbf{15{,}0\text{ pkt}}$$
2. **Rzeczywista wielkość efektu $d$ Cohena:**
   $$d = \frac{M_1 - M_2}{SD_{\text{łączne}}} = \frac{53{,}0 - 50{,}0}{15{,}0} = \frac{3{,}0}{15{,}0} = \mathbf{0{,}20}$$
   Jest to zaledwie **mały efekt** wg konwencji Cohena! Rozkłady wyników indywidualnych obu grup (o rozrzucie $SD = 15$ pkt wokół $53$ i $50$ pkt) pokrywają się w ponad **$92\%$**, a prawdopodobieństwo, że losowo wybrana osoba po treningu uzyska wyższy wynik niż losowo wybrana osoba z grupy kontrolnej, wynosi zaledwie ok. $56\%$.
3. **Wniosek wizualizacyjny (standard APA 7):**
   Błąd standardowy $SE$ maleje wraz ze wzrostem $\sqrt{n}$, więc przy dużych próbach wąsy $\pm 1\text{ SE}$ stają się bardzo krótkie i ukrywają ogromne zróżnicowanie wewnątrzgrupowe badanych. Zamiast słupków z $\pm 1\text{ SE}$ zaleca się prezentowanie **wykresów wiolinowych i skrzynkowych z punktami rozproszonymi** (ukazujących rzeczywiste $SD$ / $IQR$ próby) oraz wyraźnie opisanych **$95\%$ przedziałów ufności** ($\pm t_{\alpha/2}\cdot SE \approx \pm 1{,}98 \cdot SE$).
</details>

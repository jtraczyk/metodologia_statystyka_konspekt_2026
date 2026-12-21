# Ćwiczenie 1: Rozpoznawanie rodzaju zmiennych i skal pomiarowych Stevensa

> **Powiązany moduł konspektu:** [Moduł 03 — Operacjonalizacja zmiennych, teoria pomiaru i dobór próby](../konspekt/03-operacjonalizacja-pomiar-i-proba.qmd)

Dla każdego z poniższych dziesięciu przykładów określ:
1. **Poziom pomiaru wg taksonomii S. S. Stevensa** (*nominalna / porządkowa / interwałowa / ilorazowa*),
2. Czy zmienna jest **dyskretna** czy **ciągła** (dla zmiennych ilościowych),
3. Jaką **miarę tendencji centralnej** i **miarę dyspersji** należy dla niej zastosować.

---

### Zadanie 1. Przydział do warunku eksperymentalnego
Uczestnicy badania zostali losowo przydzieleni do trzech grup oznaczonych w arkuszu danych liczbami: `1 = trening wyobrażeń (FIT)`, `2 = rozmowa motywacyjna (MI)`, `3 = grupa bez interwencji`.

<details>
<summary>Sprawdź rozwiązanie i uzasadnienie</summary>

- **Skala pomiarowa:** **nominalna**. Liczby `1`, `2`, `3` pełnią wyłącznie funkcję etykiet kodowych — nie oznaczają ani kolejności nasilenia, ani równych odległości.
- **Właściwe statystyki opisowe:** liczebności ($n$), częstości procentowe ($\%$) oraz **dominanta ($Mo$)**. Obliczanie średniej (np. „średni numer grupy = $2{,}0$”) jest błędem metodologicznym.
</details>

---

### Zadanie 2. Kolejność ukończenia maratonu
Badacz psychologii sportu zapisuje miejsce zajęte na mecie przez biegaczy (`1. miejsce`, `2. miejsce`, `3. miejsce` itd.).

<details>
<summary>Sprawdź rozwiązanie i uzasadnienie</summary>

- **Skala pomiarowa:** **porządkowa**. Znamy dokładny porządek wyników, ale różnice czasu między `1.` a `2.` miejscem (np. 3 sekundy) oraz między `2.` a `3.` miejscem (np. 14 minut) nie są równe.
- **Właściwe statystyki opisowe:** **mediana ($Me$)** oraz **rozstęp międzykwartylowy ($IQR$)** (ew. centyle). *(Gdyby badacz zapisał dokładny czas biegu w minutach i sekundach, zmienna stałaby się ilorazowa!)*
</details>

---

### Zadanie 3. Czas reakcji w zadaniu komputerowym (efekt SNARC)
Program eksperymentalny rejestruje czas (w milisekundach) od pojawienia się cyfry na ekranie do naciśnięcia klawisza przez osobę badaną.

<details>
<summary>Sprawdź rozwiązanie i uzasadnienie</summary>

- **Skala pomiarowa:** **ilorazowa** (zmienna **ciągła**). Odległości między milisekundami są identyczne w całym zakresie, a wartość `0 ms` oznacza fizyczny brak upływu czasu (dlatego czas $800\text{ ms}$ jest dokładnie dwa razy dłuższy niż $400\text{ ms}$).
- **Właściwe statystyki opisowe:** **średnia arytmetyczna ($M$)** i **odchylenie standardowe ($SD$)** (a ponieważ rozkłady czasów reakcji bywają silnie prawoskośne — warto raportować równolegle **medianę $Me$** i **$IQR$** lub zastosować transformację logarytmiczną). Dozwolony jest także **współczynnik zmienności ($CV$)**.
</details>

---

### Zadanie 4. Wizualna skala analogowa (VAS) pewności zdania egzaminu
*„W jakim stopniu jesteś przekonany/a, że zdasz egzamin z metodologii i statystyki? Zaznacz znakiem X miejsce na poniższym odcinku:”*
`0% _____________________________________ 100%` (badacz mierzy odległość w milimetrach od lewego krańca 100-milimetrowego odcinka).

<details>
<summary>Sprawdź rozwiązanie i uzasadnienie</summary>

- **Skala pomiarowa:** traktowana w praktyce badawczej jako **interwałowa / quasi-ilorazowa** (zmienna ciągła na odcinku $[0, 100]$). Fizyczna odległość w milimetrach ma stałą jednostkę, jednak psychologicznie odczuwana różnica między $50\%$ a $60\%$ oraz między $90\%$ a $100\%$ nie musi być idealnie liniowa, dlatego w psychometrii najczęściej analizuje się ją ostrożnie na poziomie skali interwałowej.
- **Właściwe statystyki opisowe:** $M$ oraz $SD$ (przy silnej skośności blisko krańców $0\%$ lub $100\%$: $Me$ i $IQR$).
</details>

---

### Zadanie 5. Wynik wystandaryzowanego testu inteligencji (WAIS-R)
Psycholog diagnosta wpisuje do raportu ogólny iloraz inteligencji badanego na skali wekslerowskiej ($M = 100$, $SD = 15$).

<details>
<summary>Sprawdź rozwiązanie i uzasadnienie</summary>

- **Skala pomiarowa:** **interwałowa**. Jednostki są wystandaryzowane (różnica między IQ $85$ a $100$ odpowiada dokładnie $1\sigma$, tak samo jak różnica między $100$ a $115$), lecz **brakuje zera bezwzględnego** — teoretyczny wynik `0` nie oznacza całkowitego braku inteligencji, a osoba z IQ $140$ nie jest „dwa razy bardziej inteligentna” od osoby z IQ $70$.
- **Właściwe statystyki opisowe:** $M$ oraz $SD$ (nie stosujemy natomiast współczynnika zmienności $CV$ do porównań ilorazowych).
</details>

---

### Zadanie 6. Liczba poprawnie przypomnianych słów w teście pamięci
Uczestnik zapoznaje się z listą 48 rzeczowników, a po przerwie zapisuje na kartce wszystkie zapamiętane słowa (uzyskując wynik całkowity od `0` do `48`).

<details>
<summary>Sprawdź rozwiązanie i uzasadnienie</summary>

- **Skala pomiarowa:** **ilorazowa** (zmienna **dyskretna** / zliczeniowa). Istnieje naturalne zero bezwzględne (`0` przypomnianych słów = brak odtworzonego materiału w próbie), a 20 zapamiętanych słów z listy to dwa razy więcej słów niż 10. *(Uwaga psychometryczna: na poziomie ukrytego konstruktu „pojemności pamięci” relacja ze zliczeniem słów może nie być idealnie liniowa przy efektach podłogowych i sufitowych, ale sam wskaźnik behawioralny liczby słów ma własności ilorazowe).*
- **Właściwe statystyki opisowe:** $M$, $SD$ (oraz $Me$, $IQR$).
</details>

---

### Zadanie 7. Oceny końcowe na studiach
W systemie dziekanatowym widnieją oceny z przedmiotu: `2,0`, `3,0`, `3,5`, `4,0`, `4,5`, `5,0`.

<details>
<summary>Sprawdź rozwiązanie i uzasadnienie</summary>

- **Skala pomiarowa:** formalnie **porządkowa**! Zwróć uwagę na dwie rzeczy: po pierwsze w polskiej skali akademickiej nie istnieje ocena `2,5` (przeskok między `2,0` a `3,0` wynosi całą jednostkę i często odpowiada progowi $51\%$ punktów, podczas gdy kolejne stopnie dzielą przedziały co $10\%$ punktów i pół oceny). Odległości merytoryczne między stopniami nie są równe.
- **Właściwe statystyki opisowe:** dla pojedynczej oceny najbardziej adekwatna jest **mediana ($Me$)**, rozkład częstości i $IQR$ (choć administracyjnie uczelnie obliczają średnią ocen ze wielu przedmiotów jako wskaźnik quasi-interwałowy).
</details>

---

### Zadanie 8. Temperatura ciała pacjenta w stopniach Celsjusza vs Kelvina
W badaniu psychofizjologicznym mierzona jest temperatura skóry dłoni wyrażona w °C (oraz pomocniczo przeliczona na K).

<details>
<summary>Sprawdź rozwiązanie i uzasadnienie</summary>

- **Skala pomiarowa:** temperatura w **stopniach Celsjusza (°C)** to klasyczna **skala interwałowa** ($0\text{ °C}$ jest punktem zamarzania wody wybranym umownie — dzień z temperaturą $20\text{ °C}$ nie jest „dwa razy cieplejszy” fizycznie niż dzień z $10\text{ °C}$). Temperatura w **kelwinach (K)** to **skala ilorazowa**, ponieważ $0\text{ K}$ oznacza zero absolutne (całkowity brak energii kinetycznej ruchu cząsteczek).
- **Właściwe statystyki opisowe:** $M$ oraz $SD$.
</details>

---

### Zadanie 9. Numer albumu (indeksu) na studiach
Każdy student posiada unikatowy pięciocyfrowy numer albumu (np. `54120`, `61892`).

<details>
<summary>Sprawdź rozwiązanie i uzasadnienie</summary>

- **Skala pomiarowa:** **nominalna** (identyfikator), ewentualnie niosąca jedynie wtórną informację porządkową o kolejności immatrykulacji, lecz niemierząca nasilenia żadnej cechy psychologicznej osoby badanej.
- **Właściwe statystyki opisowe:** służy wyłącznie do parowania pomiarów (np. pretestu z posttestem przy zachowaniu poufności) — nie obliczamy dla niej żadnych miar położenia ani rozproszenia!
</details>

---

### Zadanie 10. Pojedyncze pytanie ze skali Likerta vs łączny wynik kwestionariusza
*(a)* Pojedyncze pytanie: *„Czy zrozumiałeś/aś klasyfikację zmiennych wg Stevensa?”* (`1 = Zdecydowanie nie`, `2 = Raczej nie`, `3 = Trudno powiedzieć`, `4 = Raczej tak`, `5 = Zdecydowanie tak`).
*(b)* Suma punktów z 20-itemowego, zwalidowanego kwestionariusza lęku jako cechy.

<details>
<summary>Sprawdź rozwiązanie i uzasadnienie</summary>

- **Skala pomiarowa:**
  - *(a)* Pojedyncza pozycja typu Likerta ma poziom **porządkowy** — właściwą miarą jest **mediana ($Me$)**, częstości kategorii oraz testy nieparametryczne (np. $\rho$ Spearmana, test $U$ Manna-Whitneya).
  - *(b)* Zagregowany wynik wielopozycyjnej skali psychometrycznej traktujemy w analizach statystycznych jako zmienną **quasi-interwałową**, co przy braku silnej asymetrii uprawnia do obliczania $M$, $SD$, współczynnika $r$ Pearsona, testu $t$ czy regresji liniowej.
</details>

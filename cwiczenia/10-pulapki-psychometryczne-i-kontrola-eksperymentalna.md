# Ćwiczenie 10: Pułapki psychometryczne — rzetelność a trafność, efekt sufitowy i kontrola eksperymentalna

> **Powiązane moduły konspektu:** [Moduł 03 — Operacjonalizacja zmiennych i pomiar](../konspekt/03-operacjonalizacja-pomiar-i-proba.qmd) oraz [Moduł 07 — Trafność, rzetelność i procedury kontrolne](../konspekt/07-trafnosc-rzetelnosc-i-kontrola.qmd)

Przeanalizuj cztery poniższe kazusy badawcze z psychometrii i projektowania eksperymentów. W każdym zadaniu zdiagnozuj błąd warsztatowy i zaproponuj ścisłe rozwiązanie metodologiczne.

---

### Kazus 1. Paradoks bardzo wysokiego współczynnika $\alpha$ Cronbacha ($\alpha = 0{,}95$)
Studentka konstruuje nową skalę „Autentycznej Empatii Społecznej” złożoną z 10 pozycji ocenianych na skali 1–5. Wszystkie pozycje brzmią niemal identycznie, np.: *„Jestem dobrym i życzliwym człowiekiem”*, *„Zawsze chętnie pomagam innym ludziom”*, *„Nigdy nie przechodzę obojętnie obok cudzych problemów”*. Po przebadaniu $N = 200$ osób studentka uzyskuje współczynnik spójności wewnętrznej **$\alpha$ Cronbacha $= 0{,}95$** i pisze w pracy dyplomowej: *„Ponieważ współczynnik rzetelności $\alpha = 0{,}95$ jest bliski jedności, narzędzie cechuje się doskonałą trafnością i bezbłędnie mierzy empatię”*.

Dodatkowo w badaniu walidacyjnym okazało się, że wynik tej skali koreluje na poziomie $r = 0{,}74$ ze Skalą Aprobaty Społecznej (potrzebą przedstawiania siebie w korzystnym świetle), natomiast na poziomie $r = 0{,}04$ z rzeczywistym zachowaniem pomocowym w sytuacji laboratoryjnej.

**Pytania:**
1. Dlaczego wniosek studentki łączący $\alpha = 0{,}95$ z „doskonałą trafnością” jest błędny?
2. Jakie zjawisko psychometryczne sztucznie zawyżyło wartość $\alpha$ Cronbacha i jakiego rodzaju trafności brakuje temu narzędziu?

<details>
<summary>Sprawdź rozwiązanie i komentarz psychometryczny</summary>

1. **Rzetelność $\neq$ trafność:** wysoka **rzetelność** (spójność wewnętrzna $\alpha = 0{,}95$) oznacza jedynie, że badani odpowiadają na wszystkie 10 pozycji w sposób wysoce powtarzalny i jednorodny (mały błąd losowy). Rzetelność jest warunkiem koniecznym, lecz **niewystarczającym** dla **trafności** — można bardzo precyzyjnie i spójnie mierzyć zupełnie inny konstrukt niż zamierzony!
2. **Diagnoza błędów narzędzia:**
   - Skrajnie wysokie $\alpha > 0{,}92$ przy wąskich parafrazach tego samego zdania sygnalizuje **redundancję pozycji testowych** (zjawisko tzw. nadmiernego zawężenia skali, ang. *bloated specifics*) — zamiast pokrywać różne aspekty empatii (poznawczą i emocjonalną), skala wielokrotnie zadaje to samo pytanie.
   - Narzędziu brakuje **trafności teoretycznej** (w tym trafności różnicowej/dyskryminacyjnej oraz kryterialnej): wysoka korelacja z aprobatą społeczną ($r = 0{,}74$) i zerowa korelacja z realnym pomaganiem ($r = 0{,}04$) dowodzą, że kwestionariusz mierzy w istocie **tendencję do autoprezentacji**, a nie empatię.
</details>

---

### Kazus 2. Plan wewnątrzgrupowy bez równoważenia kolejności: czy cisza naprawdę pogarsza uwagę?
Badacz psychologii poznawczej sprawdza w **planie wewnątrzgrupowym** ($N = 40$), jak rodzaj tła dźwiękowego wpływa na wykrywanie błędów w tekście. Każdy uczestnik wykonuje zadanie korekty trzech równoważnych tekstów (po 25 minut na każdy warunek, łącznie 75 minut ciągłej pracy przy monitorze) w stałej kolejności:
1. Warunek A: szum kawiarniany ($M = 88\%$ wykrytych błędów),
2. Warunek B: muzyka instrumentalna ($M = 79\%$ wykrytych błędów),
3. Warunek C: całkowita cisza ($M = 66\%$ wykrytych błędów).

Badacz wyciąga wniosek: *„Całkowita cisza drastycznie obniża sprawność koncentracji uwagi w porównaniu z szumem kawiarnianym ($p < 0{,}001$)”*.

**Pytanie:** Wskaż błąd w planie badawczym i rozpisz konkretną procedurę kontrolną dla 3 warunków wewnątrzgrupowych.

<details>
<summary>Sprawdź rozwiązanie i schemat kontrbalansowania</summary>

- **Błąd metodologiczny — efekty kolejności i zmęczenia jako zmienna zakłócająca:** ponieważ warunek „całkowita cisza” występował zawsze jako trzeci (między 50. a 75. minutą monotonnej pracy wzrokowej), obserwowany spadek trafności z $88\%$ do $66\%$ odzwierciedla najprawdopodobniej narastające **zmęczenie poznawcze i znużenie**, całkowicie splątane z rodzajem tła akustycznego!
- **Rozwiązanie — równoważenie kolejności (kontrbalansowanie, ang. *counterbalancing*):**
  - *Pełne kontrbalansowanie:* dla $3$ warunków istnieje $3! = 6$ wszystkich możliwych permutacji kolejności: `ABC`, `ACB`, `BAC`, `BCA`, `CAB`, `CBA`. Przydzielamy losowo równą liczbę osób (np. po $7$ osób przy $N = 42$) do każdej z sześciu sekwencji, a także wprowadzamy krótkie przerwy regeneracyjne między blokami.
  - *(Przy większej liczbie warunków, np. 5–6, gdy $k!$ jest zbyt duże, stosujemy **kwadrat łaciński**, w którym każdy warunek występuje dokładnie raz na każdej pozycji czasowej).*
</details>

---

### Kazus 3. Subtelny uśmiech eksperymentatora i brak kontroli manipulacji
W badaniu nad wpływem napojów energetyzujących na szybkość rozwiązywania łamigłówek uczestnicy nie wiedzą, czy otrzymują puszkę z kofeiną i tauryną, czy identycznie smakujące placebo (**pojedynczo ślepa próba**). Napoje przygotowuje i wręcza jednak sam autor pracy magisterskiej, który wie, który kubek zawiera kofeinę, po czym mierzy czas rozwiązania zadań stoperem ręcznym i zachęca badanych słowami *„Świetnie ci idzie!”*. Dodatkowo badacz nie sprawdził, czy osoby w grupie kofeinowej faktycznie odczuły jakiekolwiek pobudzenie fizjologiczne w ciągu 5 minut po wypiciu napoju (zanim kofeina zdążyła się wchłonąć!).

**Pytania:**
1. Jakie dwa błędy zagrażają tutaj trafności wewnętrznej i teoretycznej?
2. Zaprojektuj poprawioną procedurę pomiaru i weryfikacji manipulacji.

<details>
<summary>Sprawdź rozwiązanie</summary>

1. **Dwa kluczowe błędy:**
   - **Efekt oczekiwań eksperymentatora (efekt Rosenthala) oraz błąd instrumentacji:** prowadzący znający przydział grupowy może nieświadomie cieplejszym tonem głosu lub mową ciała silniej motywować grupę kofeinową oraz minimalnie szybciej zatrzymywać ręczny stoper na jej korzyść.
   - **Naruszenie trafności teoretycznej manipulacji (zbyt krótki czas latencji farmakologicznej i brak kontroli skuteczności manipulacji):** stężenie kofeiny we krwi osiąga szczyt dopiero po ok. 30–45 minutach od spożycia — pomiar wykonany po 5 minutach nie bada działania biochemicznego kofeiny!
2. **Poprawiona procedura:**
   - Zastosować **podwójnie ślepą próbę** (*double-blind*): osoba trzecia koduje kubki numerami (np. `Kubek 104`), tak aby ani uczestnik, ani eksperymentator prowadzący sesję nie znali zawartości aż do zakończenia zbierania danych.
   - Zastąpić ręczny stoper **automatycznym pomiarem komputerowym** o dokładności milisekundowej.
   - Odczekać 35–40 minut na wchłonięcie substancji oraz włączyć **kontrolę skuteczności manipulacji** (ang. *manipulation check*, np. pomiar tętna/ciśnienia oraz subiektywnej skali pobudzenia przed zadaniem właściwym) wraz z pytaniem kontrolnym na końcu badania sprawdzającym, czy uczestnik domyślił się warunku.
</details>

---

### Kazus 4. Dlaczego trening mnemotechnik „nie zadziałał”? Zagadka efektu sufitowego
Badacz porównuje skuteczność zaawansowanej mnemotechniki (metody pałacu pamięci) ze zwykłym powtarzaniem na próbie $N = 80$ studentów ($n = 40$ na grupę). Jako test zmiennej zależnej wręcza uczestnikom listę **10 prostych, konkretnych rzeczowników** (np. *kot, dom, stół, drzewo...*) z czasem nauki wynoszącym 3 minuty. Wyniki odtwarzania:
- Grupa pałacu pamięci: $M = 9{,}75$ słowa ($SD = 0{,}48$, $Me = 10$),
- Grupa zwykłego powtarzania: $M = 9{,}60$ słowa ($SD = 0{,}62$, $Me = 10$),
- Test różnicy: $t(78) = 1{,}21$; $p = 0{,}230$.

**Pytanie:** Jaki kształt ma rozkład zmiennej zależnej w obu grupach i dlaczego ten eksperyment nie miał szans wykryć prawdziwego działania mnemotechniki?

<details>
<summary>Sprawdź diagnozę efektu sufitowego</summary>

- **Zjawisko:** klasyczny **efekt sufitowy** (ang. *ceiling effect*), generujący silnie **lewoskośny rozkład wyników** ($\gamma_1 < 0$, gdzie $M < Me = Mo = 10$) oraz sztuczne stłumienie wariancji na górnym krańcu skali.
- **Mechanizm błędu:** lista 10 prostych słów przy 3 minutach nauki jest zadaniem skrajnie łatwym dla zdrowych dorosłych — mieści się niemal w granicach pamięci krótkotrwałej wspartej prostym powtarzaniem. Skoro ponad $75\%$ osób w grupie kontrolnej bez żadnej techniki zdobywa maksymalne $10/10$ punktów, skala pomiarowa „kończy się” i fizycznie uniemożliwia grupie mnemotechnicznej ujawnienie swojej przewagi (np. zdolności zapamiętania 35 słów!).
- **Naprawa:** przeprowadzić wcześniej **badanie pilotażowe** kalibrujące trudność zadania (np. wydłużyć listę do 40–50 słów o zróżnicowanej abstrakcyjności i wprowadzić odroczenie z zadaniem dystrakcyjnym), tak aby średnia grupy kontrolnej oscylowała wokół środka skali (ok. $40\text{–}50\%$ poprawnych odpowiedzi), z dala od efektu podłogowego i sufitowego.
</details>

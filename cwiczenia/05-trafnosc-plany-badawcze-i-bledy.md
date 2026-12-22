# Ćwiczenie 5: Detektyw metodologiczny — plany badawcze i zagrożenia dla trafności

> **Powiązane moduły konspektu:** [Moduł 01 — Nauka a wiedza potoczna](../konspekt/01-nauka-a-wiedza-potoczna.qmd), [Moduł 06 — Modele badawcze: eksperyment a korelacja](../konspekt/06-modele-badawcze-eksperyment-a-korelacja.qmd) oraz [Moduł 07 — Trafność, rzetelność i kontrola](../konspekt/07-trafnosc-rzetelnosc-i-kontrola.qmd)

Wcielasz się w rolę recenzenta naukowego w czasopiśmie psychologicznym. Poniżej przedstawiono **pięć opisów badań**, na podstawie których autorzy sformułowali jednoznaczne wnioski przyczynowo-skutkowe. Dla każdego scenariusza określ:
1. **Rzeczywisty typ planu badawczego** (*prawdziwy eksperyment / plan quasi-eksperymentalny / plan grup naturalnych / plan przedeksperymentalny bez grupy kontrolnej*),
2. **Główne zagrożenie dla trafności wniosków** (używając ścisłej terminologii ze [Słownika PL–EN](../SLOWNIK.md)),
3. **Sposób naprawy procedury**, który pozwoliłby rzetelnie zweryfikować hipotezę.

---

### Scenariusz 1. „Jesienny warsztat oddechowy leczy skrajny lęk egzaminacyjny!”
Na początku października przebadano $N = 600$ studentów pierwszego roku kwestionariuszem lęku egzaminacyjnego. Do udziału w 4-tygodniowym warsztacie relaksacji przeponowej zaproszono $30$ osób, które uzyskały **najwyższe wyniki w całym roczniku** (powyżej 95. centyla). W listopadzie powtórzono pomiar tym samym kwestionariuszem u tych $30$ osób — średni poziom lęku spadł o $6{,}4$ punktu ($t(29) = 3{,}42$; $p = 0{,}002$). Autorzy ogłaszają wysoką skuteczność terapeutyczną warsztatu.

<details>
<summary>Sprawdź diagnozę metodologiczną i sposób naprawy</summary>

- **Typ planu:** jedogrupowy plan *pretest–posttest* bez grupy kontrolnej (plan przedeksperymentalny).
- **Główne zagrożenie dla trafności wewnętrznej:** **regresja do średniej** (oraz dodatkowo zjawisko historii/adaptacji do studiów). Ponieważ każdy pomiar zawiera losowy błąd ($X = T + E$), do grupy o skrajnie wysokich wynikach w październiku trafiły nieproporcjonalnie często osoby mające przejściowo gorszy dzień ($E > 0$). W drugim pomiarze błąd losowy oscyluje z powrotem wokół zera, przez co średnia wyselekcjonowanej grupy skrajnej obniża się samoczynnie — nawet gdyby warsztat w ogóle nie działał!
- **Naprawa procedury:** wyłonić w październiku np. $60$ osób o najwyższych wynikach, a następnie zastosować **randomizację** (losowo przydzielić $n = 30$ osób do warsztatu oddechowego i $n = 30$ do **aktywnego warunku kontrolnego**). O skuteczności świadczy dopiero większy spadek lęku w grupie warsztatowej niż w grupie kontrolnej.
</details>

---

### Scenariusz 2. „Aplikacja uważności (*mindfulness*) obniża wypalenie zawodowe o 40%!”
Zespół badawczy zrekrutował $N = 120$ pracowników korporacji i za pomocą **randomizacji blokowej** przydzielił ich po równo do dwóch warunków ($n = 60$ na grupę):
- **Warunek eksperymentalny:** codzienne, 45-minutowe sesje w aplikacji medytacyjnej przez 8 tygodni oraz prowadzenie szczegółowego dzienniczka emocji.
- **Warunek kontrolny:** brak dodatkowych zadań między pierwszym a drugim pomiarem.

Wymagający trening ukończyło $33$ spośród $60$ uczestników grupy eksperymentalnej (pozostałe $27$ osób zrezygnowało z powodu natłoku obowiązków w pracy), natomiast w grupie kontrolnej końcową ankietę wypełniło $58$ z $60$ osób. Porównanie końcowych średnich wykazało znacznie niższe wypalenie u osób, które ukończyły program aplikacji ($p < 0{,}001$).

<details>
<summary>Sprawdź diagnozę metodologiczną i sposób naprawy</summary>

- **Typ planu:** wyjściowo **plan eksperymentalny**, w którym losową równoważność grup zniweczyła selektywna rezygnacja uczestników.
- **Główne zagrożenie dla trafności wewnętrznej:** **tendencyjna (nierównomierna) utrata osób badanych** (ang. *differential attrition / dropout*). Z wymagającego programu wycofało się aż $45\%$ uczestników — przede wszystkim osoby najbardziej przeciążone pracą i zagrożone wypaleniem! W rezultacie w postteście grupy eksperymentalnej pozostała wyselekcjonowana podgrupa osób dysponujących wolnym czasem i wysoką samokontrolą, porównywana z niemal pełną próbą w grupie kontrolnej.
- **Naprawa procedury:** (1) dopasować obciążenie czasowe do możliwości badanych i zastosować **aktywny warunek kontrolny** o zbliżonym zaangażowaniu czasowym; (2) monitorować przyczyny rezygnacji i raportować analizę zgodną z zaplanowanym przydziałem (*intention-to-treat*, ITT), a nie wyłącznie analizę osób, które wytrwały do końca (*per-protocol*).
</details>

---

### Scenariusz 3. „Poranna nauka metodą map myśli podwaja zapamiętywanie materiału!”
Badaczka chce przetestować autorską metodę nauki z wykorzystaniem map myśli. W klasie II A (profil biologiczno-chemiczny) sama prowadzi zajęcia nową metodą w każdy wtorek na 1. godzinie lekcyjnej (8:00). W klasie II B (profil humanistyczny) nauczyciel przedmiotowy prowadzi zajęcia metodą tradycyjną w piątki na 7. godzinie lekcyjnej (14:25). W końcowym teście z biologii klasa II A uzyskuje istotnie wyższy wynik ($p = 0{,}004$).

<details>
<summary>Sprawdź diagnozę metodologiczną i sposób naprawy</summary>

- **Typ planu:** **plan quasi-eksperymentalny** (występuje interwencja, lecz brak indywidualnej **randomizacji** — porównywane są gotowe klasy szkolne).
- **Kluczowe zagrożenia dla trafności wewnętrznej (wielokrotne zmienne zakłócające):**
  1. **Błąd selekcji:** klasa o profilu biologiczno-chemicznym różni się już na starcie wiedzą wyjściową i motywacją do nauki biologii od klasy humanistycznej.
  2. **Zmienna zakłócająca — pora dnia i zmęczenie:** wtorek rano kontra piątek po południu.
  3. **Zmienna zakłócająca — osoba prowadzącego i brak zaślepienia:** autorka metody zna hipotezę i może nieświadomie okazywać większy entuzjazm (**efekt oczekiwań eksperymentatora / Rosenthala**).
- **Naprawa procedury:** zastosować indywidualną **randomizację blokową** wewnątrz tych samych klas (lub wylosować kilkadziesiąt klas w eksperymencie klastrowym), ustandaryzować porę zajęć, przeszkolić neutralnych prowadzących i zapewnić ślepą ocenę zakodowanych testów końcowych.
</details>

---

### Scenariusz 4. „Specyficzne wyobrażenia sensoryczne odpowiadają za całość spadku masy ciała!”
W nawiązaniu do badania treningu wyobrażeń funkcjonalnych FIT (zob. zbiór [`dane/interwencja-wyobrazeniowa-fit.csv`](../dane/interwencja-wyobrazeniowa-fit.csv)) załóżmy, że badacz porównał wyłącznie grupę otrzymującą pięć indywidualnych, empatycznych sesji treningu FIT ($M = 4{,}50\text{ kg}$ redukcji masy ciała) z pasywną grupą z listy oczekującej, która nie miała żadnego kontaktu z terapeutą ($M = 0{,}50\text{ kg}$; $p < 0{,}001$). Na tej podstawie wnioskuje, że *„wyłącznie multisensoryczne wizualizowanie celu odpowiada za utratę $4\text{ kg}$ masy ciała”*.

<details>
<summary>Sprawdź diagnozę metodologiczną i sposób naprawy</summary>

- **Typ planu:** **plan eksperymentalny** z pasywną grupą kontrolną — poprawny pod względem randomizacji, lecz niewystarczający pod względem **trafności teoretycznej** wniosku o specyficznym mechanizmie działania.
- **Główne zagrożenie dla trafności teoretycznej i wewnętrznej:** brak **aktywnego warunku kontrolnego**. Grupa FIT różni się od listy oczekującej nie tylko samym generowaniem wyobrażeń, ale również czasem poświęconym przez specjalistę, relacją terapeutyczną, regularnym monitorowaniem postępów i **efektem placebo** (oczekiwaniami poprawy).
- **Naprawa procedury:** dokładnie tak jak w oryginalnym badaniu Solbrig i in. (2019) oraz w pliku [`dane/interwencja-wyobrazeniowa-fit.csv`](../dane/interwencja-wyobrazeniowa-fit.csv), należy włączyć **aktywny warunek kontrolny** — np. rozmowę motywacyjną (MI) o identycznej liczbie i długości spotkań, różniącą się wyłącznie brakiem komponentu wyobrażeniowego.
</details>

---

### Scenariusz 5. „Gra na skrzypcach zwiększa iloraz inteligencji płynnej u nastolatków!”
Zespół badawczy zaprosił do laboratorium $n = 45$ uczniów szkół muzycznych grających na skrzypcach od co najmniej 6 lat oraz $n = 45$ uczniów liceów ogólnokształcących, którzy nigdy nie uczyli się gry na instrumencie. Wykonano test matryc Ravena i przeprowadzono **test $t$ Studenta dla prób niezależnych**, uzyskując wynik istotny statystycznie: $t(88) = 2{,}85$; $p = 0{,}005$; $d = 0{,}60$. Portal popularnonaukowy publikuje nagłówek: *„Eksperyment dowiódł, że nauka gry na skrzypcach podnosi IQ o 9 punktów!”*.

<details>
<summary>Sprawdź diagnozę metodologiczną i sposób naprawy</summary>

- **Typ planu:** **plan grup naturalnych** (plan nieeksperymentalny / korelacyjny typu *ex post facto*). Sam fakt zastosowania testu $t$ Studenta **nie czyni badania eksperymentem** — badacz nie manipulował nauką gry na instrumencie ani nie przydzielał dzieci losowo do szkoły muzycznej!
- **Główne zagrożenie dla wnioskowania przyczynowego:** naruszenie kryteriów przyczynowości J. S. Milla — **odwrócona przyczynowość (selekcja wstępna)** oraz **zmienne zakłócające**. Dzieci o wyższych wyjściowych zdolnościach poznawczych, wyższej sumienności oraz pochodzące z rodzin o wyższym statusie społeczno-ekonomicznym (SES) znacznie częściej zdają egzaminy wstępne do szkół muzycznych i utrzymują wieloletni trening.
- **Naprawa procedury:** przeprowadzić **prawdziwy eksperyment podłużny** z pomiarem początkowym (*pretestem*), przydzielając losowo dzieci początkujące np. do rocznych zajęć gry na instrumencie vs aktywnego warunku kontrolnego (np. zajęć plastycznych lub teatralnych).
</details>

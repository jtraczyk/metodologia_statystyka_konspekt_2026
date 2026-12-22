# Ćwiczenie 9: Kryzys replikacyjny w praktyce — *p-hacking*, *HARKing* i warsztat prerejestracji

> **Powiązany moduł konspektu:** [Moduł 11 — Wielkość efektu, moc statystyczna, kryzys replikacyjny i otwarta nauka](../konspekt/11-wielkosc-efektu-moc-i-otwarta-nauka.qmd) · **Symulator:** Laboratorium 5 (ścieżka: Analiza mocy)

---

## Część A. Audyt dziennika laboratoryjnego — zdemaskuj wątpliwe praktyki badawcze (QRPs)

W głośnym artykule opublikowanym w 2012 roku zespół badawczy doniósł, że **2-minutowe wpatrywanie się w fotografię lasu przed przystąpieniem do zadania zwiększa twórcze myślenie o ponad 60%** ($t(32) = 2{,}14$; $p = 0{,}040$; $d = 0{,}73$). Pięć lat później konsorcjum 6 niezależnych laboratoriów przeprowadziło prerejestrowaną replikację bezpośrednią na łącznej próbie $N = 420$ osób, uzyskując wynik zerowy: $t(418) = 0{,}41$; $p = 0{,}682$; $d = 0{,}04$; $95\%\text{ CI } [-0{,}15;\; 0{,}23]$.

Podczas audytu otwartych notatek z oryginalnego eksperymentu z 2012 roku ujawniono faktyczny przebieg badania:
- Pierwotny cel badania zapisany w notatniku brzmiał: *„Sprawdzić, czy zdjęcia miast zwiększają stres i czujność poznawczą w porównaniu ze zdjęciami przyrody oraz szarym ekranem”*.
- Badacze nie wykonali analizy mocy przed badaniem. Przebadali najpierw po $12$ osób w każdym z trzech warunków. Gdy porównania okazały się nieistotne ($p = 0{,}19$), dobrali kolejne $5$ osób na grupę, po czym znów sprawdzili wartość $p$ ($p = 0{,}08$), więc dobrali jeszcze po $2$ osoby, zatrzymując rekrutację dokładnie w chwili osiągnięcia $p = 0{,}040$ ($n = 19$ na grupę).
- W procedurze zastosowano aż **pięć różnych wskaźników zależnych**: test odległych skojarzeń (RAT), test nietypowych zastosowań cegły (AUT — oceniany pod kątem płynności, giętkości i oryginalności), skalę nastroju PANAS, tętno spoczynkowe oraz zadanie Stroopa. W artykule opisano **wyłącznie** wynik oryginalności w teście cegły (jedyny, który przekroczył $p < 0{,}05$), pomijając milczeniem pozostałe cztery miary oraz całkowicie przemilczając trzecią grupę (szary ekran).
- Dodatkowo przed ostatecznym wyliczeniem testu $t$ usunięto ze zbioru dwie osoby z grupy „las”, które wymyśliły tylko jedno zastosowanie cegły — z adnotacją *„prawdopodobnie nie przyłożyły się do zadania”* (choć analogicznie niskich wyników nie usunięto z grupy „miasto”!).
- We wstępie teoretycznym manuskryptu autorzy napisali: *„Opierając się na teorii regeneracji uwagi Kaplana (1995), od początku postawiliśmy ścisłą hipotezę kierunkową, zgodnie z którą ekspozycja na zieleń selektywnie podnosi oryginalność myślenia dywergencyjnego”*.

**Polecenia:**
1. Zidentyfikuj i nazwij **pięć konkretnych wątpliwych praktyk badawczych (QRPs)** popełnionych w badaniu z 2012 roku.
2. Wykorzystując **Laboratorium 5 (Analiza mocy)**, wyjaśnij, dlaczego nawet przy założeniu niewielkiego prawdziwego efektu (np. $\delta = 0{,}15$) oryginalna publikacja o próbie $n = 17\text{–}19$ na grupę musiała drastycznie przeszacować wielkość efektu (*klątwa zwycięzcy*).
3. Czy zerowy wynik replikacji ($N = 420$, $d = 0{,}04$) dowodzi celowego sfałszowania (fabrykacji) danych przez pierwszych autorów?

<details>
<summary>Sprawdź pełny audyt metodologiczny i wyjaśnienie</summary>

1. **Pięć zidentyfikowanych wątpliwych praktyk badawczych (QRPs):**
   - **Opcjonalne zatrzymywanie zbierania danych (podglądanie danych, ang. *optional stopping / data peeking*):** wielokrotne testowanie hipotezy po dodaniu kolejnych kilku badanych i przerwanie rekrutacji natychmiast po przypadkowym zejściu wartości $p$ poniżej $0{,}05$ drastycznie zawyża rzeczywisty odsetek błędów I rodzaju (znacznie powyżej nominalnych $5\%$).
   - **Selektywne raportowanie zmiennych zależnych (*cherry-picking*):** przy 5 niezależnych miarach prawdopodobieństwo uzyskania co najmniej jednego wyniku $p < 0{,}05$ przy całkowicie prawdziwej $H_0$ rośnie z $5\%$ do $1 - (0{,}95)^5 \approx \mathbf{22{,}6\%}$!
   - **Ukrywanie warunków eksperymentalnych:** pominięcie w publikacji grupy kontrolnej z szarym ekranem uniemożliwia czytelnikowi ocenę, czy to „las podniósł”, czy może „zatłoczone miasto obniżyło” wyniki.
   - **Arbitralne, asymetryczne wykluczanie obserwacji *post hoc*:** usuwanie niskich wyników wyłącznie w grupie eksperymentalnej (po zapoznaniu się z ich wpływem na hipotezę) sztucznie zawyża średnią grupy „las” i zmniejsza jej wariancję.
   - ***HARKing* (*Hypothesizing After the Results are Known*):** przedstawienie we wstępie wyniku czysto eksploracyjnego (i wyselekcjonowanego spośród wielu prób) jako rzekomo przewidzianego *a priori* na gruncie teorii Kaplana.

2. **Mechanizm „klątwy zwycięzcy” w małej próbie ($n \approx 17$):**
   Przy $n = 17$ osobach na grupę ($df = 32$) błąd standardowy wielkości efektu wynosi $SE_d \approx \sqrt{2/17} \approx 0{,}34$, a próg istotności $t_{\text{kryt}} = 2{,}04$ wymaga zaobserwowania efektu w próbie równego co najmniej **$d_{\text{obs}} \ge 0{,}70$**! Żaden mniejszy efekt z tak małej próby nie przekroczy progu $p < 0{,}05$. Połączenie małej próby, *p-hackingu* oraz **błędu publikacyjnego (efektu szuflady)** gwarantuje, że w literaturze ukazują się niemal wyłącznie drastycznie zawyżone oszacowania.

3. **Wątpliwe praktyki (QRPs) a oszustwo naukowe (fabrykacja danych):**
   Nieudana replikacja **nie oznacza fabrykacji danych** (jak w sprawie Diederika Stapela). Przez dekady elastyczność analityczna przy małych próbach była błędnie akceptowana jako rutynowy warsztat badawczy — jej skutkiem były liczne wyniki fałszywie dodatnie powstające bez wpisywania zmyślonych liczb do arkusza danych.
</details>

---

## Część B. Warsztat otwartej nauki — napisz szczelną prerejestrację (*AsPredicted*)

Zaprojektuj zwięzły, **6-punktowy protokół prerejestracji** (wzorowany na formularzu *AsPredicted.org* / OSF) dla uczciwego badania weryfikującego hipotezę z Części A, tak aby **każdy z pięciu stopni swobody badacza został precyzyjnie zablokowany przed zebraniem pierwszego uczestnika**. Na koniec wyjaśnij jednym zdaniem, co dodatkowo daje **raport rejestrowany (*Registered Report*)** ponad zwykłą prerejestrację.

<details>
<summary>Sprawdź wzorcowy formularz prerejestracji i rolę raportu rejestrowanego</summary>

### Wzorcowy wpis prerejestracyjny (przed rozpoczęciem zbierania danych):
1. **Hipoteza główna (kierunkowa):** Osoby eksponowane przez 2 minuty na fotografię lasu uzyskają wyższy średni wskaźnik oryginalności w zadaniu nietypowych zastosowań (AUT) niż osoby eksponowane na fotografię ulicy miejskiej oraz neutralny szary ekran ($\mu_{\text{las}} > \mu_{\text{szary}} > \mu_{\text{miasto}}$).
2. **Kluczowa zmienna zależna (jedna miara pierwszorzędowa):** średnia ocena oryginalności odpowiedzi w 3-minutowym teście AUT, wyliczona przez dwóch niezależnych sędziów kompetentnych nieznających przynależności grupowej badanych (**podwójnie ślepa próba**, przy zgodności $\text{ICC} \ge 0{,}80$). Pozostałe zmienne (np. nastrój PANAS) zostają jawnie oznaczone jako **dodatkowe analizy eksploracyjne**.
3. **Warunki eksperymentalne i randomizacja:** 3 warunki międzygrupowe (`las`, `miasto`, `szary_ekran`) z komputerową **randomizacją blokową** zapewniającą równoliczność grup.
4. **Planowana liczebność próby i reguła zatrzymania:** na podstawie analizy mocy *a priori* dla minimalnego interesującego efektu $d = 0{,}40$ (moc $1 - \beta = 0{,}80$, $\alpha = 0{,}05$) rekrutujemy dokładnie **$n = 100$ osób na warunek ($N = 300$ łącznie)**. Dane nie będą podglądane ani analizowane przed zamknięciem rekrutacji 300. osoby.
5. **Obiektywne kryteria wykluczenia obserwacji (*a priori*):** wykluczamy wyłącznie osoby, które: (a) nie ukończyły procedury z przyczyn technicznych, (b) błędnie odpowiedziały na pytanie kontrolne sprawdzające uwagę, lub (c) podały $0$ odpowiedzi w zadaniu AUT — stosując identyczną, automatyczną regułę we wszystkich trzech warunkach przed odkodowaniem grup.
6. **Dokładny model statystyczny:** jednoczynnikowa analiza wariancji (ANOVA Welcha w razie naruszenia jednorodności wariancji) z zaplanowanymi kontrastami kierunkowymi i korektą Holma-Bonferroniego dla porównań wielokrotnych.

### Co dodatkowo zapewnia raport rejestrowany (*Registered Report*)?
Podczas gdy zwykła prerejestracja chroni przed *p-hackingiem* i *HARKingiem*, redakcja czasopisma nadal może odrzucić gotowy artykuł z wynikiem nieistotnym ($p > 0{,}05$); **raport rejestrowany** przenosi recenzję i gwarancję publikacji (*in-principle acceptance*) na etap **przed zebraniem danych**, dzięki czemu całkowicie eliminuje również **błąd publikacyjny (efekt szuflady)**!
</details>

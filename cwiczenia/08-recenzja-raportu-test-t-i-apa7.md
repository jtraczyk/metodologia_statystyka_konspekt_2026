# Ćwiczenie 8: Recenzja wadliwego raportu z testu $t$ — dobór testu, założenia i korekta APA 7

> **Powiązany moduł konspektu:** [Moduł 08 — Porównywanie grup: rodzina testów $t$](../konspekt/08-porownywanie-grup-test-t.qmd) oraz [Kompendium APA 7](../zasoby/sciagawka-dobor-testu-i-apa7.md) · **Zbiór danych:** [`dane/interwencja-wyobrazeniowa-fit.csv`](../dane/interwencja-wyobrazeniowa-fit.csv) · **Symulator:** Laboratorium 5

---

## Część A. Znajdź 6 błędów w raporcie studenta na podstawie wydruku z pakietu `jamovi`

Student przeanalizował w programie **jamovi** podzbiór danych [`dane/interwencja-wyobrazeniowa-fit.csv`](../dane/interwencja-wyobrazeniowa-fit.csv) obejmujący dwie losowo przydzielone grupy: grupę treningu wyobrażeń funkcjonalnych `fit_wyobrazenia` ($n = 40$) oraz grupę pasywną `brak_interwencji` ($n = 40$). Zmienną zależną była redukcja masy ciała po 6 miesiącach (`redukcja_masy_kg`).

Wydruk z pakietu **jamovi** przedstawia się następująco:
- **Statystyki opisowe:**
  - `fit_wyobrazenia` ($n = 40$): $M = 4{,}50$; $SD = 5{,}80$; $Me = 4{,}46$; $IQR = 7{,}77$; test Shapira-Wilka: $W = 0{,}98$; $p = 0{,}682$.
  - `brak_interwencji` ($n = 40$): $M = 0{,}50$; $SD = 3{,}80$; $Me = 0{,}83$; $IQR = 5{,}37$; test Shapira-Wilka: $W = 0{,}97$; $p = 0{,}415$.
- **Test jednorodności wariancji Levene’a:** $F(1, 78) = 4{,}07$; **$p = 0{,}047$**.
- **Tabela testów porównania dwóch grup niezależnych:**

| Rodzaj testu | Statystyka | $df$ | $p$ | Różnica średnich | $SE$ różnicy | Wielkość efektu | $95\%\text{ CI}$ efektu |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Test $t$ Studenta** | $3{,}65$ | $78{,}00$ | $0{,}00047$ | $4{,}00$ | $1{,}10$ | $d = 0{,}82$ | $[0{,}36;\; 1{,}27]$ |
| **Test $t$ Welcha** | $3{,}65$ | $67{,}27$ | $0{,}00052$ | $4{,}00$ | $1{,}10$ | $d = 0{,}82$ | $[0{,}36;\; 1{,}27]$ |

Na tej podstawie student zamieścił w pracy zaliczeniowej następujący akapit:

> *„Ponieważ w teście Levene’a uzyskano wynik istotny statystycznie ($p = 0{,}047 < 0{,}05$), założenie o równości wariancji zostało potwierdzone, dlatego zastosowano klasyczny test t-Studenta dla prób zależnych. Analiza udowodniła na 100%, że grupa treningu FIT schudła średnio $4{,}50\text{ kg}$, a grupa kontrolna $0{,}50\text{ kg}$, co było wysoce istotne statystycznie ($t = 3{,}65$; $p = 0{,}000$). Oznacza to ogromny efekt bez konieczności podawania dodatkowych wskaźników.”*

**Polecenia:**
1. Wypunktuj **sześć konkretnych błędów metodologicznych, statystycznych i redakcyjnych (APA 7)** w powyższym akapicie.
2. Napisz od podstaw bezbłędny, kompletny opis tego wyniku zgodnie ze standardem APA 7.

<details>
<summary>Sprawdź listę 6 błędów oraz wzorcową redakcję APA 7</summary>

### 1. Sześć błędów w opisie studenta:
1. **Odwrócona interpretacja testu Levene’a i błędny wybór testu:** w teście Levene’a hipoteza zerowa zakłada równość wariancji ($H_0\colon \sigma_1^2 = \sigma_2^2$). Wynik $p = 0{,}047 < 0{,}05$ oznacza **odrzucenie założenia o homogeniczności wariancji** ($SD = 5{,}80$ vs $SD = 3{,}80$), dlatego należało zaraportować odporny **test $t$ Welcha** ($df = 67{,}27$), a nie klasyczny test $t$ Studenta! *(Dodatkowo błędem ortograficznym jest pisownia z łącznikiem „test t-Studenta” zamiast poprawnego **test $t$ Studenta**).*
2. **Pomylenie prób niezależnych z zależnymi:** badano dwie odrębne grupy po $n = 40$ różnych osób (**plan międzygrupowy — próby niezależne**), a nie powtarzany pomiar tych samych osób!
3. **Nienaukowe sformułowanie *„analiza udowodniła na 100%”*:** wnioskowanie statystyczne ma zawsze charakter probabilistyczny — nigdy nie „udowadniamy hipotezy ze 100% pewnością”.
4. **Brak odchyleń standardowych ($SD$) przy średnich oraz brak stopni swobody ($df$) przy statystyce $t$:** zgodnie z APA 7 każdej średniej $M$ musi towarzyszyć $SD$, a zapis statystyki ma postać $t(67{,}27) = 3{,}65$.
5. **Błędny zapis `p = 0,000`:** wartość $p$ w teście dwustronnym nigdy nie wynosi dokładnie zera! Każdą wartość mniejszą od jednej tysięcznej ($0{,}00052$) zapisujemy obowiązkowo jako **$p < 0{,}001$**.
6. **Pominięcie ustandaryzowanej wielkości efektu ($d$ Cohena) oraz jej $95\%$ przedziału ufności:** sama wartość $p$ nie informuje o sile efektu — w raporcie należy podać $d = 0{,}82$; $95\%\text{ CI } [0{,}36;\; 1{,}27]$.

### 2. Wzorcowy opis wyniku w standardzie APA 7:
> W celu sprawdzenia wpływu treningu wyobrażeń funkcjonalnych (FIT) na redukcję masy ciała przeprowadzono test $t$ Welcha dla prób niezależnych (z uwagi na istotne naruszenie założenia o jednorodności wariancji w teście Levene’a, $F(1, 78) = 4{,}07$; $p = 0{,}047$). Wykazano, że po 6 miesiącach osoby z grupy treningu FIT uzyskały istotnie większy spadek masy ciała ($M = 4{,}50\text{ kg}$; $SD = 5{,}80$) niż osoby z grupy bez interwencji ($M = 0{,}50\text{ kg}$; $SD = 3{,}80$), $t(67{,}27) = 3{,}65$; $p < 0{,}001$; $d = 0{,}82$; 95% CI $[0{,}36;\; 1{,}27]$. Zaobserwowana wielkość efektu była duża.
</details>

---

## Część B. Drzewo decyzyjne — dobierz właściwy test porównania dwóch pomiarów

Dla każdego z czterech poniższych badań wskaż **dokładnie jeden najwłaściwszy test statystyczny** spośród pięciu opcji: *(a) test $t$ Studenta dla prób niezależnych, (b) test $t$ Welcha dla prób niezależnych, (c) test $U$ Manna-Whitneya, (d) test $t$ dla prób zależnych, (e) test znaków rangowanych Wilcoxona* — oraz krótko uzasadnij wybór:

1. Porównanie czasu reakcji (w ms) na słowa emocjonalne vs słowa neutralne prezentowane w losowej kolejności **tym samym $N = 35$ uczestnikom**; rozkład różnic wewnątrzparowych nie odbiega od rozkładu normalnego ($p_{\text{Shapiro-Wilk}} = 0{,}54$).
2. Porównanie deklarowanej satysfakcji z pierwszej sesji terapeutycznej mierzonej **pojedynczym pytaniem na 5-stopniowej skali porządkowej** (`1 = bardzo niezadowolony` … `5 = bardzo zadowolony`) pomiędzy dwiema niezależnymi grupami pacjentów ($n_1 = 22$, $n_2 = 24$), przy silnej lewoskośności wyników.
3. Porównanie nasilenia depresji (suma punktów w skali BDI-II) między małą grupą kliniczną ($n_1 = 18$, $SD_1 = 13{,}4$) a dużą grupą kontrolną ($n_2 = 65$, $SD_2 = 5{,}1$); rozkłady w grupach są zbliżone do normalnych, test Levene’a daje $p < 0{,}001$.
4. Porównanie liczby ataków paniki w tygodniu poprzedzającym terapię oraz w tygodniu po zakończeniu terapii u **tych samych $N = 16$ pacjentów**; rozkład różnic jest skrajnie prawoskośny z pojedynczą wartością odstającą ($p_{\text{Shapiro-Wilk}} = 0{,}002$).

<details>
<summary>Sprawdź poprawny dobór testów i uzasadnienia</summary>

1. **Test $t$ dla prób zależnych** *(opcja d)* — plan wewnątrzgrupowy (każda osoba badana w obu warunkach), zmienna ilorazowa (ms) i spełnione założenie normalności rozkładu różnic wewnątrzparowych.
2. **Test $U$ Manna-Whitneya** *(opcja c)* — dwie próby niezależne, ale zmienna mierzona wyłącznie pojedynczą pozycją na **skali porządkowej** przy silnej asymetrii (raportujemy mediany $Me$, $IQR$ oraz korelację rangowo-dwuseryjną $r_{rb}$).
3. **Test $t$ Welcha dla prób niezależnych** *(opcja b)* — dwie grupy niezależne o silnie nierównych wariancjach ($SD = 13{,}4$ vs $5{,}1$) i jednocześnie nierównych liczebnościach ($18$ vs $65$); w takich warunkach klasyczny test $t$ Studenta traci kontrolę nad błędem I rodzaju, natomiast korekta Welcha działa rzetelnie.
4. **Test znaków rangowanych Wilcoxona** *(opcja e)* — powtarzany pomiar u tych samych osób (próby zależne), lecz mała próba ($N = 16$) i silne naruszenie normalności rozkładu różnic wewnątrzparowych wykluczają parametryczny test $t$.
</details>

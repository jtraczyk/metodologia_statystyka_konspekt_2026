# Ćwiczenie 2: Formułowanie, operacjonalizacja i korekta hipotez badawczych

> **Powiązane moduły konspektu:** [Moduł 02 — Teoria naukowa, model i formułowanie hipotez](../konspekt/02-teoria-model-i-hipotezy.qmd) oraz [Moduł 03 — Operacjonalizacja zmiennych](../konspekt/03-operacjonalizacja-pomiar-i-proba.qmd)

---

## Część A. Diagnoza błędnie sformułowanych hipotez

Wskaż, jakie kryterium metodologiczne narusza każda z poniższych propozycji hipotez, a następnie przeformułuj ją w poprawną, testowalną i falsyfikowalną hipotezę na poziomie teoretycznym oraz operacyjnym:

1. *„Media społecznościowe mają związek z funkcjonowaniem psychicznym młodzieży.”*
2. *„Osoby uzyskujące wysokie wyniki w testach pamięci roboczej charakteryzują się sprawniejszą pamięcią roboczą niż osoby uzyskujące wyniki niskie.”*
3. *„Każda decyzja ryzykowna człowieka jest motywowana nieświadomym dążeniem do równowagi życiowej — zarówno wtedy, gdy człowiek podejmuje ryzyko, jak i wtedy, gdy go unika.”*
4. *„Studenci, którzy mają dobre podejście do życia, lepiej radzą sobie na studiach.”*
5. *„Wywołanie u osób badanych silnego, przewlekłego stresu finansowego przez odebranie im oszczędności obniży ich zdolność koncentracji uwagi.”*

<details>
<summary>Sprawdź diagnozę błędów i przykładowe poprawne przeformułowania</summary>

1. **Błąd: hipoteza skrajnie ogólna.** Nie określono ani wymiaru korzystania z mediów społecznościowych (czas pasywnego przeglądania? liczba interakcji?), ani aspektu funkcjonowania psychicznego, ani charakteru relacji.
   - *Poprawna hipoteza kierunkowa (operacyjna):* „Im więcej minut dziennie nastolatkowie w wieku 15–18 lat spędzają na pasywnym przeglądaniu serwisów społecznościowych (pomiar z systemowego rejestru czasu przed ekranem), tym wyższy wynik uzyskują w Skali Porównań Społecznych oraz w Skali Depresji Becka (BDI-II)”.
2. **Błąd: hipoteza tautologiczna (prawdziwa z definicji).** Wynik w teście pamięci roboczej jest wskaźnikiem operacyjnym samego konstruktu pamięci roboczej — badacz przyrównuje konstrukt do jego własnej definicji pomiarowej.
   - *Poprawna hipoteza:* należy powiązać pamięć roboczą z **odrębnym konstruktem**, np.: „Wyższa pojemność pamięci roboczej (mierzona zadaniem *Operation Span*) wiąże się z wyższą trafnością rozwiązywania sylogizmów logicznych pod presją czasu”.
3. **Błąd: hipoteza niefalsyfikowalna (naruszenie kryterium demarkacji Poppera).** Ponieważ zarówno podjęcie ryzyka, jak i jego uniknięcie ma rzekomo potwierdzać to samo twierdzenie, żaden możliwy wynik eksperymentu nie jest w stanie go obalić.
   - *Poprawna hipoteza:* należy wskazać warunek różnicujący zachowanie, np.: „Osoby wprowadzone eksperymentalnie w stan zmęczenia poznawczego częściej wybierają bezpieczną opcję domyślną niż opcję ryzykowną o wyższej wartości oczekiwanej w porównaniu z grupą kontrolną”.
4. **Błąd: pojęcia nieostre, potoczne i wieloznaczne** (*„dobre podejście do życia”*, *„lepiej radzą sobie”*).
   - *Poprawna hipoteza:* „Wyższy poziom optymizmu dyspozycyjnego (mierzony Testem Orientacji Życiowej LOT-R) wiąże się z niższym nasileniem stresu egzaminacyjnego oraz wyższą średnią ocen po pierwszym roku studiów”.
5. **Błąd: naruszenie zasady nieszkodzenia (hipoteza niemożliwa do etycznej weryfikacji eksperymentalnej).**
   - *Poprawne przeformułowanie metodologiczne:* zastąpienie nieetycznej manipulacji **planem korelacyjnym / podłużnym** (pomiar naturalnie występującego subiektywnego obciążenia finansowego a wykonanie zadania uwagi) lub bezpieczną, krótkotrwałą i w pełni odwracalną manipulacją laboratoryjną (np. torowaniem myślenia o ograniczonym budżecie w grze symulacyjnej).
</details>

---

## Część B. Od pytania badawczego do hipotez $H_1$ i $H_0$ w dwóch modelach badawczych

Rozważ problem badawczy: **lęk przed matematyką a uczenie się statystyki przez studentów psychologii** (zob. zbiór [`dane/lek-matematyczny-amas.csv`](../dane/lek-matematyczny-amas.csv)).

1. Sformułuj dla tego problemu:
   - parę hipotez ($H_1$ kierunkową oraz $H_0$) na poziomie **operacyjnym** w **modelu korelacyjnym**,
   - parę hipotez ($H_1$ kierunkową oraz $H_0$) na poziomie **operacyjnym** w **modelu eksperymentalnym**, wskazując zmienną niezależną (ZN), zmienną zależną (ZZ) oraz potencjalną zmienną zakłócającą i sposób jej kontroli.

<details>
<summary>Sprawdź wzorcowe rozwiązanie</summary>

### 1. Model korelacyjny
- **Predyktor ($X$):** nasilenie lęku przed matematyką mierzone wynikiem w Skróconej Skali Lęku przed Matematyką (AMAS).
- **Zmienna kryterialna ($Y$):** wynik punktowy w ustandaryzowanym teście wiedzy i umiejętności ze statystyki.
- **$H_1$ (operacyjna, kierunkowa):** W populacji studentów im wyższy wynik w skali AMAS, tym niższy wynik punktowy w końcowym teście ze statystyki ($\rho < 0$).
- **$H_0$:** W populacji studentów nie występuje ujemny związek liniowy między wynikiem w skali AMAS a wynikiem w teście ze statystyki ($\rho \ge 0$, a w ujęciu dwustronnym $\rho = 0$). *(Zwróć uwagę na użycie greckiej litery $\rho$ oznaczającej parametr populacji, a nie statystyki z próby $r$!).*

### 2. Model eksperymentalny
- **Zmienna niezależna (ZN):** udział w krótkiej interwencji poznawczo-wyobrażeniowej redukującej lęk przed matematyką (2 poziomy: warunek interwencyjny vs aktywny warunek kontrolny obejmujący neutralny wykład o organizacji czasu nauki o identycznym czasie trwania).
- **Zmienna zależna (ZZ):** wynik punktowy w końcowym teście ze statystyki.
- **Kontrola zmiennych zakłócających (np. wyjściowych zdolności matematycznych, zmęczenia, oczekiwań):** zastosowano **randomizację blokową**, ustandaryzowano czas trwania obu sesji oraz wykorzystano aktywny warunek kontrolny i ślepą ocenę zakodowanych prac testowych.
- **$H_1$ (operacyjna, kierunkowa):** Studenci przydzieleni losowo do interwencji redukującej lęk przed matematyką uzyskają wyższy średni wynik w teście ze statystyki niż studenci z aktywnej grupy kontrolnej ($\mu_{\text{interwencja}} > \mu_{\text{kontrola}}$).
- **$H_0$:** Średni wynik w teście ze statystyki w populacji studentów poddanych interwencji nie jest wyższy od średniego wyniku w aktywnej grupie kontrolnej ($\mu_{\text{interwencja}} \le \mu_{\text{kontrola}}$, a w teście dwustronnym $\mu_{\text{interwencja}} = \mu_{\text{kontrola}}$).
</details>

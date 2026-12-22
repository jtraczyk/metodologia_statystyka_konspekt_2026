/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const MODULE_QUIZZES: Record<string, QuizQuestion[]> = {
  '01-nauka-a-wiedza-potoczna': [
    {
      id: 'q-01-1',
      question:
        'Badacz chce udowodnić, że nowy trening uważności redukuje stres skuteczniej niż sam kontakt z terapeutą i pozytywne oczekiwania uczestników. Jaki warunek porównawczy powinien zastosować obok randomizacji?',
      options: [
        'Aktywny warunek kontrolny o identycznym czasie kontaktu, lecz bez ćwiczeń uważności',
        'Wyłącznie pomiar początkowy i końcowy w jednej grupie eksperymentalnej',
        'Pasywny warunek kontrolny (lista oczekujących bez żadnego kontaktu)',
        'Dobór wygodny ochotników, którzy już wcześniej praktykowali uważność',
      ],
      correctIndex: 0,
      explanation:
        'Tylko aktywny warunek kontrolny (np. spotkania edukacyjne o tej samej długości i strukturze bez specyficznego składnika interwencji) pozwala oddzielić działanie samego mechanizmu teoretycznego od efektu placebo, uwagi specjalisty i oczekiwań badanych.',
    },
    {
      id: 'q-01-2',
      question:
        'Po zapoznaniu się z wynikiem eksperymentu student stwierdza: „To przecież oczywiste, od początku wiedziałem, że taki będzie rezultat”. Które zjawisko poznawcze najlepiej opisuje tę reakcję?',
      options: [
        'Efekt szuflady (błąd publikacyjny)',
        'Złudzenie pewności wstecznej (ang. hindsight bias)',
        'Regresja do średniej',
        'Próżniactwo społeczne',
      ],
      correctIndex: 1,
      explanation:
        'Złudzenie pewności wstecznej (Fischhoff, 1975) polega na przecenianiu po fakcie stopnia, w jakim wynik badania był możliwy do przewidzenia przed jego poznaniem — co często rodzi złudne przekonanie, że badania empiryczne potwierdzają jedynie „zdrowy rozsądek”.',
    },
    {
      id: 'q-01-3',
      question:
        'Co wykazały niezależne badania z aktywną grupą kontrolną (np. Kable i in., 2017; Simons i in., 2016) na temat komercyjnych gier do „treningu mózgu”?',
      options: [
        'Trwale podnoszą ogólny iloraz inteligencji płynnej po 10 tygodniach ćwiczeń',
        'Poprawiają wyniki w samych trenowanych zadaniach, ale nie dają dalekiego transferu na codzienne funkcjonowanie poznawcze',
        'Działają wyłącznie u osób o dominacji lewej półkuli mózgu',
        'Pogarszają pamięć roboczą w porównaniu z pasywną grupą kontrolną',
      ],
      correctIndex: 1,
      explanation:
        'Systematyczne przeglądy i badania fMRI z aktywną kontrolą dowodzą występowania tzw. bliskiego transferu (wprawy w samej trenowanej mini-grze) przy braku wiarygodnych dowodów na daleki transfer (ogólną poprawę pamięci roboczej czy podejmowania decyzji).',
    },
  ],

  '02-teoria-model-i-hipotezy': [
    {
      id: 'q-02-1',
      question:
        'Które ze sformułowań narusza kryterium falsyfikowalności K. Poppera lub jest tautologią?',
      options: [
        'Studenci śpiący poniżej 6 godzin przed egzaminem uzyskają niższy średni wynik niż studenci śpiący 8 godzin.',
        'Osoby o wysokiej sprawności pamięci roboczej uzyskują wyższe wyniki w zadaniach mierzących sprawność pamięci roboczej.',
        'Im wyższy wynik w skali lęku przed matematyką AMAS, tym niższy wynik w teście ze statystyki.',
        'Wprowadzenie presji czasu zwiększy liczbę błędów w zadaniu sylogistycznym.',
      ],
      correctIndex: 1,
      explanation:
        'Zdanie to jest hipotezą tautologiczną (błędnym kołem w definiowaniu): definiuje konstrukt poprzez jego własny pomiar, przez co jest prawdziwe z samej definicji i nie wnosi sprawdzalnej empirycznie wiedzy o relacji dwóch odrębnych zmiennych.',
    },
    {
      id: 'q-02-2',
      question:
        'W badaniu uzyskano wynik testu statystycznego $p = 0{,}28$ (przy przyjętym poziomie istotności $\\alpha = 0{,}05$). Jaki wniosek jest metodologicznie uprawniony?',
      options: [
        'Udowodniliśmy prawdziwość hipotezy zerowej ($H_0$) — w populacji na pewno nie ma żadnego efektu.',
        'Prawdopodobieństwo, że hipoteza zerowa jest prawdziwa, wynosi dokładnie $28\\%$.',
        'Brak podstaw do odrzucenia hipotezy zerowej ($H_0$) — zebrane dane nie dostarczają wystarczających dowodów na istnienie efektu.',
        'Należy zamienić test dwustronny na jednostronny, aby zmniejszyć wartość $p$ o połowę.',
      ],
      correctIndex: 2,
      explanation:
        'W paradygmacie NHST nie udowadniamy prawdziwości $H_0$ (wynik nieistotny może wynikać np. z niewystarczającej mocy testu przy małej próbie). Wartość $p$ nie jest też prawdopodobieństwem prawdziwości $H_0$, lecz prawdopodobieństwem danych przy założeniu $H_0$.',
    },
  ],

  '03-operacjonalizacja-pomiar-i-proba': [
    {
      id: 'q-03-1',
      question:
        'Wynik wystandaryzowanego testu inteligencji WAIS-R ($M = 100$, $SD = 15$) reprezentuje poziom skali:',
      options: [
        'Nominalnej — liczby są jedynie etykietami kategorii diagnostycznych',
        'Porządkowej — znamy wyłącznie kolejność badanych bez stałej jednostki',
        'Interwałowej — przedziały są równe, lecz brakuje fizycznego zera bezwzględnego',
        'Ilorazowej — osoba z IQ 140 jest dokładnie dwa razy bardziej inteligentna niż osoba z IQ 70',
      ],
      correctIndex: 2,
      explanation:
        'Skala IQ jest klasycznym przykładem skali interwałowej: różnice są wystandaryzowane w jednostkach odchylenia standardowego, ale punkt 0 jest umowny i nie oznacza całkowitego braku inteligencji, dlatego nie wolno tworzyć ilorazów („dwa razy więcej”).',
    },
    {
      id: 'q-03-2',
      question:
        'Badacz zrekrutował 80 ochotników wśród studentów swojej uczelni, a następnie za pomocą generatora liczb losowych przydzielił po 40 osób do warunku eksperymentalnego i kontrolnego. Które stwierdzenie poprawnie opisuje tę procedurę?',
      options: [
        'Zastosowano losowy dobór próby z populacji, ale zabrakło randomizacji.',
        'Zastosowano nielosowy (wygodny) dobór próby oraz randomizację do warunków badawczych.',
        'Zastosowano dobór warstwowy zapewniający pełną trafność zewnętrzną na populację kraju.',
        'Jest to plan quasi-eksperymentalny, ponieważ próba nie pochodzi z operatu losowania.',
      ],
      correctIndex: 1,
      explanation:
        'Sposób pozyskania ochotników to nielosowy dobór wygodny (ogranicza trafność zewnętrzną), natomiast losowy przydział zrekrutowanych osób do warunków to pełnoprawna randomizacja, która konstytuuje prawdziwy eksperyment i chroni trafność wewnętrzną.',
    },
  ],

  '04-statystyka-opisowa-i-wizualizacja': [
    {
      id: 'q-04-1',
      question:
        'Rozkład czasu reakcji w zadaniu poznawczym charakteryzuje się silną skośnością dodatnią (prawostronną) oraz kilkoma bardzo długimi czasami odpowiedzi. Jak ułożą się miary tendencji centralnej i co należy zaraportować?',
      options: [
        '$M < Me < Mo$; należy raportować wyłącznie średnią i wariancję',
        '$Mo < Me < M$; warto raportować odporną medianę ($Me$) oraz rozstęp międzykwartylowy ($IQR$)',
        '$Mo = Me = M$; należy raportować wyłącznie dominantę',
        '$Me < Mo < M$; należy usunąć połowę obserwacji z prawego ogona',
      ],
      correctIndex: 1,
      explanation:
        'W rozkładzie prawoskośnym długi prawy ogon wysokich wartości przesuwa średnią arytmetyczną w kierunku wyższych wartości ($Mo < Me < M$). Mediana ($Me$) i rozstęp międzykwartylowy ($IQR$) są odporne na wartości skrajne i trafniej opisują typowy wynik próby.',
    },
    {
      id: 'q-04-2',
      question:
        'W teście o rozkładzie normalnym ($\\mu = 50$, $\\sigma = 10$) uczestniczka uzyskała wynik $X = 70$. Ile wynosi jej wynik standaryzowany $z$ i jak wypada na tle populacji?',
      options: [
        '$z = +2{,}00$ — wynik leży 2 odchylenia standardowe powyżej średniej (powyżej ok. $97{,}7\\%$ populacji)',
        '$z = +0{,}50$ — wynik leży pół odchylenia powyżej średniej',
        '$z = +20{,}0$ — wynik przekracza regułę trzech sigm',
        '$z = -2{,}00$ — wynik wskazuje na deficyt względem normy',
      ],
      correctIndex: 0,
      explanation:
        'Ze wzoru $z = (X - \\mu) / \\sigma = (70 - 50) / 10 = +2{,}00$. Z reguły trzech sigm przedział $\\mu \\pm 2\\sigma$ obejmuje ok. $95{,}4\\%$ obserwacji, więc w samym prawym ogonie powyżej $+2\\sigma$ znajduje się zaledwie ok. $2{,}3\\%$ populacji.',
    },
  ],

  '05-rozklad-z-proby-ctg-i-przedzialy-ufnosci': [
    {
      id: 'q-05-1',
      question:
        'Badacz chce zmniejszyć błąd standardowy średniej ($SE$) — a tym samym szerokość $95\\%$ przedziału ufności — dokładnie dwukrotnie. Jak musi zmienić liczebność próby $n$ (przy założeniu tej samej zmienności $\\sigma$ w populacji)?',
      options: [
        'Zwiększyć liczebność próby dwukrotnie (np. z $n = 25$ do $n = 50$)',
        'Zwiększyć liczebność próby czterokrotnie (np. z $n = 25$ do $n = 100$)',
        'Zmniejszyć liczebność próby o połowę',
        'Liczebność próby nie wpływa na błąd standardowy $SE$, lecz tylko na $SD$',
      ],
      correctIndex: 1,
      explanation:
        'Ponieważ w mianowniku wzoru $SE = \\sigma / \\sqrt{n}$ znajduje się pierwiastek z liczebności próby, dwukrotna redukcja błędu standardowego wymaga czterokrotnego zwiększenia próby ($\\sqrt{4} = 2$).',
    },
    {
      id: 'q-05-2',
      question:
        'W pojedynczym badaniu uzyskano $95\\%$ przedział ufności dla różnicy średnich między terapią a kontrolą równy $[1{,}20;\\; 5{,}80]$ pkt. Który wniosek dotyczący dwustronnego testu hipotezy $H_0\\colon \\mu_1 - \\mu_2 = 0$ na poziomie $\\alpha = 0{,}05$ jest prawdziwy?',
      options: [
        'Wynik testu jest istotny statystycznie ($p < 0{,}05$), ponieważ przedział nie zawiera wartości $0$.',
        'Wynik testu jest nieistotny ($p > 0{,}05$), ponieważ przedział jest szerszy niż 2 punkty.',
        'Prawdziwa różnica populacyjna zmienia się losowo między $1{,}20$ a $5{,}80$ w kolejnych dniach.',
        'Nie da się powiązać przedziału ufności z wynikiem testu $t$.',
      ],
      correctIndex: 0,
      explanation:
        'Dwustronny $95\\%$ przedział ufności dla różnicy średnich wyklucza wartość $0$ wtedy i tylko wtedy, gdy odpowiadający mu dwustronny test $t$ daje wynik istotny statystycznie na poziomie $\\alpha = 0{,}05$ ($p < 0{,}05$).',
    },
  ],

  '06-modele-badawcze-eksperyment-a-korelacja': [
    {
      id: 'q-06-1',
      question:
        'Psycholog porównał za pomocą testu $t$ czas reakcji u 40 wieloletnich graczy gier strategicznych oraz 40 osób niegrających w gry. Do jakiego planu badawczego należy to badanie?',
      options: [
        'Prawdziwy plan eksperymentalny w warunkach laboratoryjnych',
        'Plan grup naturalnych (nieeksperymentalny / korelacyjny), gdyż brak w nim manipulacji i randomizacji',
        'Eksperyment terenowy z podwójnie ślepą próbą',
        'Plan wewnątrzgrupowy z powtarzanym pomiarem',
      ],
      correctIndex: 1,
      explanation:
        'Zastosowanie testu $t$ nie czyni badania eksperymentem. Ponieważ badacz nie przydzielał losowo osób do wieloletniego grania w gry, lecz porównał zastane populacje (plan grup naturalnych), różnica może wynikać z wcześniejszych predyspozycji poznawczych (błędu selekcji).',
    },
    {
      id: 'q-06-2',
      question:
        'Dyrekcja szkoły wprowadza nowy program integracyjny w gotowej klasie II A, natomiast klasa II B realizuje dotychczasowy program. Po semestrze porównuje spójność obu klas. Jaki to plan badawczy?',
      options: [
        'Plan quasi-eksperymentalny (występuje interwencja, lecz brak losowego przydziału jednostek do warunków)',
        'Klasyczny eksperyment z randomizacją blokową',
        'Studium pojedynczego przypadku',
        'Metaanaliza',
      ],
      correctIndex: 0,
      explanation:
        'Wprowadzono celowe oddziaływanie porównawcze, ale nie dokonano randomizacji uczniów do warunków (wykorzystano zastane oddziały klasowe, które mogły różnić się już przed interwencją) — jest to definicyjna cecha planu quasi-eksperymentalnego.',
    },
  ],

  '07-trafnosc-rzetelnosc-i-kontrola': [
    {
      id: 'q-07-1',
      question:
        'Nowo skonstruowana skala psychometryczna daje u tych samych osób niemal identyczne wyniki w pomiarze powtórzonym po 3 tygodniach ($r = 0{,}92$), ale zamiast deklarowanej „empatii” w rzeczywistości mierzy potrzebę aprobaty społecznej. Jaka jest ta skala?',
      options: [
        'Zarówno trafna, jak i rzetelna',
        'Trafna teoretycznie, lecz całkowicie nierzetelna',
        'Wysoko rzetelna, lecz nietrafna teoretycznie',
        'Pozbawiona błędu systematycznego',
      ],
      correctIndex: 2,
      explanation:
        'Wysoka powtarzalność pomiaru oznacza wysoką rzetelność, jednak mierzenie innego konstruktu niż zamierzony oznacza brak trafności teoretycznej. Rzetelność jest warunkiem koniecznym, lecz niewystarczającym dla trafności.',
    },
    {
      id: 'q-07-2',
      question:
        'W badaniu klinicznym ani pacjent, ani psycholog oceniający nasilenie objawów po terapii nie wiedzą, czy pacjent został wylosowany do warunku aktywnego, czy do warunku kontrolnego. Jak nazywa się ta procedura i przed czym chroni?',
      options: [
        'Dobór kwotowy — chroni przed utratą mocy statystycznej',
        'Podwójnie ślepa próba — chroni przed oczekiwaniami badanych oraz efektem oczekiwań eksperymentatora (Rosenthala)',
        'Kontrbalansowanie — chroni przed regresją do średniej',
        'Randomizacja prosta — chroni przed błędem publikacyjnym',
      ],
      correctIndex: 1,
      explanation:
        'Podwójnie ślepa próba (ang. double-blind study) ukrywa przynależność grupową zarówno przed uczestnikiem, jak i przed badaczem zbierającym dane, eliminując subtelne, nieświadome faworyzowanie grupy eksperymentalnej.',
    },
  ],

  '08-porownywanie-grup-test-t': [
    {
      id: 'q-08-1',
      question:
        'Porównujemy dwie nierównoliczne grupy ($n_1 = 22$, $n_2 = 75$), a test Levene’a wykazuje istotne naruszenie homogeniczności wariancji ($p = 0{,}004$). Jaką procedurę należy wybrać w pakiecie statystycznym?',
      options: [
        'Klasyczny test $t$ Studenta, ponieważ jest niewrażliwy na nierówne wariancje przy różnych liczebnościach',
        'Test $t$ Welcha, który nie zakłada równości wariancji i koryguje stopnie swobody',
        'Test niezależności $\\chi^2$',
        'Współczynnik zmienności $CV$',
      ],
      correctIndex: 1,
      explanation:
        'Przy równoczesnym wystąpieniu nierównych wariancji i nierównolicznych grup ($n_1 \\neq n_2$) klasyczny test $t$ Studenta istotnie zniekształca rzeczywisty poziom błędu I rodzaju. Test $t$ Welcha koryguje błąd standardowy i stopnie swobody, dlatego jest rekomendowany w tej sytuacji (a coraz częściej również domyślnie).',
    },
    {
      id: 'q-08-2',
      question:
        'Nowy program profilaktyki depresji w rzeczywistości pomaga pacjentom w populacji ($d = 0{,}40$), jednak zespół badawczy przebadał zbyt małą próbę ($n = 15$ na grupę) i uzyskał $p = 0{,}29$, ogłaszając brak efektu. Jaki błąd popełniono?',
      options: [
        'Błąd I rodzaju ($\\alpha$ — fałszywy alarm)',
        'Błąd II rodzaju ($\\beta$ — przeoczenie istniejącego w populacji efektu)',
        'Korelację pozorną',
        'Plagiat mozaikowy',
      ],
      correctIndex: 1,
      explanation:
        'Brak odrzucenia fałszywej hipotezy zerowej (gdy w populacji efekt faktycznie istnieje) to błąd II rodzaju ($\\beta$), będący typową konsekwencją prowadzenia badań o niewystarczającej mocy statystycznej.',
    },
    {
      id: 'q-08-3',
      question:
        'Student zapisał w pracy zaliczeniowej: „Grupa eksperymentalna różniła się istotnie od kontrolnej, $t = 3{,}65$; $p = 0{,}000$”. Jakie błędy w standardzie APA 7 popełnił?',
      options: [
        'Zapis jest w pełni poprawny i kompletny.',
        'Zapomniał podać stopni swobody $df$ przy $t$, zapisał niemożliwe $p = 0{,}000$ zamiast $p < 0{,}001$, pominął statystyki opisowe grup ($M, SD$) oraz wielkość efektu ($d$ Cohena z $95\\%\\text{ CI}$).',
        'Powinien zapisać wartość $t$ z czterema miejscami po przecinku oraz pominąć wartość $p$.',
        'W teście $t$ nie wolno podawać średnich arytmetycznych, lecz wyłącznie dominantę.',
      ],
      correctIndex: 1,
      explanation:
        'Kompletny raport APA 7 wymaga: (1) $M$ i $SD$ obu porównywanych grup, (2) statystyki $t(df)$ ze stopniami swobody w nawiasie, (3) zapisu $p < 0{,}001$ (nigdy $p = 0{,}000$) oraz (4) miary wielkości efektu $d$ Cohena wraz z $95\\%\\text{ CI}$.',
    },
  ],

  '09-korelacja-i-wspolzmiennosc': [
    {
      id: 'q-09-1',
      question:
        'W badaniu uzyskano współczynnik korelacji liniowej $r$ Pearsona między lękiem przed matematyką a wynikiem egzaminu równy $r = -0{,}50$ ($p < 0{,}001$). Jaki odsetek wariancji wyników egzaminu jest wspólny z lękiem przed matematyką?',
      options: [
        '$50\\%$ wariancji',
        '$-50\\%$ wariancji',
        '$25\\%$ wariancji ($R^2 = (-0{,}50)^2 = 0{,}25$)',
        '$75\\%$ wariancji',
      ],
      correctIndex: 2,
      explanation:
        'Procent wspólnej (wyjaśnionej liniowo) zmienności określa współczynnik determinacji $R^2 = r^2 \\times 100\\%$ (zawsze nieujemny). Dla $r = -0{,}50$ wynosi on $(-0{,}50)^2 = 0{,}25$, czyli dokładnie $25\\%$.',
    },
    {
      id: 'q-09-2',
      question:
        'Dlaczego w głośnych badaniach obserwacyjnych z lat 90. kobiety stosujące hormonalną terapię zastępczą (HTZ) miały o $50\\%$ mniej zawałów serca, mimo że późniejszy eksperyment z randomizacją (WHI) wykazał wzrost ryzyka?',
      options: [
        'W badaniu obserwacyjnym błędnie obliczono średnią arytmetyczną zamiast mediany.',
        'Zadziałała zmienna zakłócająca (status społeczno-ekonomiczny i zdrowszy styl życia — tzw. błąd zdrowego użytkownika), którą wyeliminowała dopiero randomizacja w RCT.',
        'Próba w badaniu obserwacyjnym była zbyt mała ($N < 30$).',
        'Współczynnik $r$ Pearsona nie działa dla danych medycznych.',
      ],
      correctIndex: 1,
      explanation:
        'Kobiety dobrowolnie przyjmujące profilaktykę były przeciętnie zamożniejsze, bardziej aktywne fizycznie i lepiej odżywione. Bez randomizacji zmienna zakłócająca wytworzyła silną korelację pozorną o przeciwnym znaku niż rzeczywiste działanie leku w badanej grupie wiekowej.',
    },
    {
      id: 'q-09-3',
      question:
        'Który współczynnik podniesiony do kwadratu jest dokładnie równy przyrostowi wyjaśnionej wariancji ($\\Delta R^2$) po dodaniu nowego predyktora do modelu regresji?',
      options: [
        'Korelacja prosta zerowego rzędu ($r_{XY}$)',
        'Korelacja cząstkowa ($r_{XY \\cdot Z}$)',
        'Korelacja semicząstkowa ($sr$, oznaczana też jako Part)',
        'Współczynnik $\\tau$ Kendalla',
      ],
      correctIndex: 2,
      explanation:
        'Korelacja semicząstkowa ($sr$) oczyszcza z wpływu pozostałych zmiennych wyłącznie nowy predyktor $X$, odnosząc go do całkowitej wariancji zmiennej wyjaśnianej $Y$ — dlatego $sr^2 = \\Delta R^2$.',
    },
  ],

  '10-regresja-liniowa-i-diagnostyka': [
    {
      id: 'q-10-1',
      question:
        'W modelu regresji wielokrotnej przewidującym intencje profilaktyczne ($\\hat{Y} = 4{,}76 + 0{,}49 X_1 - 0{,}16 X_2$) predyktor $X_1$ ma $\\beta_1 = 0{,}42$, a predyktor $X_2$ ma $\\beta_2 = -0{,}24$. Co oznacza wartość $b_1 = 0{,}49$?',
      options: [
        'Predyktor $X_1$ wyjaśnia samodzielnie $49\\%$ wariancji zmiennej $Y$.',
        'Wzrost $X_1$ o 1 jednostkę na oryginalnej skali wiąże się z oczekiwanym wzrostem $\\hat{Y}$ o $0{,}49$ jednostki przy utrzymaniu $X_2$ na stałym poziomie.',
        'Korelacja między $X_1$ a $X_2$ wynosi $0{,}49$.',
        'Prawdopodobieństwo popełnienia błędu I rodzaju wynosi $0{,}49$.',
      ],
      correctIndex: 1,
      explanation:
        'Niestandaryzowany współczynnik regresji $b_1$ określa zmianę przewidywanej wartości $\\hat{Y}$ (w jej oryginalnych jednostkach) przypadającą na wzrost $X_1$ o 1 jednostkę, przy statystycznej kontroli pozostałych predyktorów w równaniu.',
    },
    {
      id: 'q-10-2',
      question:
        'W diagnostyce modelu regresji wielokrotnej czynnik rozdęcia wariancji wyniósł $VIF = 12{,}4$, a na wykresie reszt względem wartości przewidywanych punkty układają się w wyraźny „lejek” rozszerzający się w prawo. Jakie dwa problemy wykryto?',
      options: [
        'Silną współliniowość predyktorów oraz heteroskedastyczność reszt',
        'Idealną homoskedastyczność oraz brak obserwacji wpływowych',
        'Zbyt dużą moc statystyczną oraz efekt sufitowy',
        'Naruszenie skali nominalnej oraz ujemne $R^2$',
      ],
      correctIndex: 0,
      explanation:
        '$VIF \\ge 10$ świadczy o krytycznej współliniowości (redundancji) predyktorów rozdymającej błędy standardowe $SE(b)$, natomiast kształt lejka na wykresie reszt oznacza naruszenie stałości wariancji reszt, czyli heteroskedastyczność.',
    },
    {
      id: 'q-10-3',
      question:
        'W dwuetapowej regresji hierarchicznej ($N = 245$) Krok 1 (1 predyktor) wyjaśnił $R^2 = 0{,}154$, a Krok 2 (po dodaniu drugiego predyktora) osiągnął $R^2 = 0{,}209$ ($p < 0{,}001$ dla $\\Delta F$). Które stwierdzenie poprawnie opisuje wynik Kroku 2?',
      options: [
        'Drugi predyktor pogorszył dopasowanie modelu, ponieważ $F$ spadło z $44{,}30$ do $31{,}95$.',
        'Dołączenie drugiego predyktora istotnie zwiększyło wyjaśnioną wariancję o $\\Delta R^2 = 0{,}055$ ($5{,}5\\%$, co odpowiada jego $sr^2$), a pełny model testowany jest z $df = (2, 242)$.',
        'Oba predyktory łącznie wyjaśniają $0{,}154 + 0{,}209 = 36{,}3\\%$ wariancji zmiennej wyjaśnianej.',
        'Do równania predykcji $\\hat{Y}$ należy podstawić współczynniki standaryzowane $\\beta$ zamiast $b$.',
      ],
      correctIndex: 1,
      explanation:
        '$R^2$ w Kroku 2 ($20{,}9\\%$) jest już łączną wariancją wyjaśnioną przez oba predyktory (nie sumujemy $R^2$ obu kroków!). Różnica $\\Delta R^2 = 0{,}209 - 0{,}154 = 0{,}055$ ($5{,}5\\%$) określa unikalny wkład nowego predyktora ($sr^2$), a stopnie swobody pełnego modelu wynoszą $df_1 = k = 2$ oraz $df_2 = N - k - 1 = 242$.',
    },
  ],

  '11-wielkosc-efektu-moc-i-otwarta-nauka': [
    {
      id: 'q-11-1',
      question:
        'Badacz analizuje zebrane dane na kilkanaście sposobów (wyklucza różne obserwacje, włącza rozmaite współzmienne, dzieli próby według płci), a w artykule opisuje wyłącznie tę wersję analizy, w której uzyskał $p = 0{,}041$, przedstawiając ją we wstępie jako hipotezę przewidzianą przed badaniem. Jak nazywają się te praktyki?',
      options: [
        'Replikacja konceptualna oraz metaanaliza PRISMA',
        'Wyławianie istotności (p-hacking) oraz HARKing (formułowanie hipotez po poznaniu wyników)',
        'Analiza czułości oraz raport rejestrowany',
        'Kontrbalansowanie oraz poprawka Bessela',
      ],
      correctIndex: 1,
      explanation:
        'Wielokrotne, elastyczne modyfikowanie analiz w celu przekroczenia progu $p < 0{,}05$ to p-hacking, a formułowanie we wstępie hipotezy dostosowanej post hoc do uzyskanych wyników to HARKing — dwie główne wątpliwe praktyki badawcze (QRPs), którym zapobiega prerejestracja.',
    },
    {
      id: 'q-11-2',
      question:
        'Czym różni się format Raportu Rejestrowanego (ang. Registered Report) od zwykłej prerejestracji badania na platformie OSF?',
      options: [
        'W Raporcie Rejestrowanym recenzja naukowa i wstępna akceptacja artykułu do druku odbywają się PRZED zebraniem danych, co eliminuje błąd publikacyjny (efekt szuflady).',
        'Raport Rejestrowany pozwala zmieniać hipotezy po zebraniu danych bez informowania czytelników.',
        'W Raporcie Rejestrowanym nie wolno obliczać wielkości efektu $d$ Cohena.',
        'Zwykła prerejestracja wymaga próby $N > 5000$, a Raport Rejestrowany nie.',
      ],
      correctIndex: 0,
      explanation:
        'Zwykła prerejestracja utrwala plan analiz ze znacznikiem czasu, ale redakcja czasopisma nadal mogłaby odrzucić tekst z wynikiem nieistotnym. W Raporcie Rejestrowanym decyzja redakcyjna (In-Principle Acceptance) zapada na podstawie jakości teorii i metody jeszcze przed zebraniem danych.',
    },
  ],

  '12-zrodla-danych-i-etyka-badan': [
    {
      id: 'q-12-1',
      question:
        'W eksperymencie społecznym konieczne było zamaskowanie prawdziwego celu zadania (decepcja). Jaki bezwzględny obowiązek spoczywa na badaczu bezpośrednio po zakończeniu pomiaru?',
      options: [
        'Opublikowanie danych osobowych uczestników w celu zwiększenia przejrzystości badania',
        'Przeprowadzenie pełnej procedury odkłamania (sesji wyjaśniającej, debriefingu) ujawniającej cel badania i przywracającej komfort emocjonalny badanego',
        'Zobowiązanie uczestnika do podpisania zakazu wycofania zgody na wykorzystanie danych',
        'Usunięcie z analizy osób, które zadawały pytania po badaniu',
      ],
      correctIndex: 1,
      explanation:
        'Zgodnie z Kodeksem Etyczno-Zawodowym Psychologa PTP oraz standardami APA po każdym zastosowaniu wprowadzenia w błąd badacz musi niezwłocznie przeprowadzić rzetelny debriefing, wyjaśnić powód maskowania i zadbać o dobrostan uczestnika.',
    },
    {
      id: 'q-12-2',
      question:
        'Student skopiował zdanie z artykułu naukowego, zamienił w nim trzy przymiotniki na synonimy, nie użył cudzysłowu i nie podał nazwiska autora ani roku publikacji. Jak należy zakwalifikować taki fragment?',
      options: [
        'Wzorcowa parafraza akademicka zgodna z APA 7',
        'Plagiat mozaikowy (pozorna parafraza bez atrybucji źródła)',
        'Dopuszczalne przytoczenie wiedzy powszechnej',
        'Cytat wtórny',
      ],
      correctIndex: 1,
      explanation:
        'Mechaniczna podmiana pojedynczych wyrazów przy zachowaniu struktury składniowej oryginału — zwłaszcza bez powołania źródła — stanowi plagiat mozaikowy. Poprawna parafraza wymaga wyrażenia myśli od podstaw własnymi słowami z podaniem autora i roku (np. Strelau, 1998).',
    },
  ],
};

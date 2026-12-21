/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PortalTabNumber } from '../types/appTab';

export type TutorialVisualKind =
  | 'box-hidden-bimodal'
  | 'box-violin-reveal'
  | 'box-jitter-n'
  | 'box-variance-compare'
  | 'box-skew-mean-median'
  | 'clt-skewed-pop'
  | 'clt-small-n2'
  | 'clt-medium-n10'
  | 'clt-rule-n30'
  | 'clt-bimodal-magic'
  | 'dist-iq-sigma'
  | 'dist-zscore-129'
  | 'dist-pos-skew'
  | 'dist-kurtosis-tails'
  | 'dist-qq-detective'
  | 'ci-single-draw'
  | 'ci-waterfall-95'
  | 'ci-narrow-n50'
  | 'ci-tradeoff-80-99'
  | 'ci-pvalue-dance'
  | 'ttest-signal-noise'
  | 'ttest-alpha-trap'
  | 'ttest-power-n86'
  | 'ttest-strict-alpha'
  | 'ttest-one-sided'
  | 'power-underpowered-n14'
  | 'power-winner-curse'
  | 'power-sesoi-target'
  | 'power-80-vs-90'
  | 'corr-negative-amas'
  | 'corr-venn-r2'
  | 'corr-zero-cloud'
  | 'corr-outlier-sabotage'
  | 'corr-weak-large-n'
  | 'reg-2d-ols'
  | 'reg-3d-plane'
  | 'reg-vif-explosion'
  | 'reg-cooks-outlier'
  | 'reg-apa-report';

export interface TutorialCheckpoint {
  prompt: string;
  options: string[];
  correctIndex: number;
  feedback: string;
}

export interface TutorialStep {
  stepNumber: number;
  shortTabLabel: string;
  title: string;
  hudControlBadge: string;
  kpiReadout: string;
  visualKind: TutorialVisualKind;
  userAction: string;
  caseNarrative: string;
  observation: string;
  presetId?: string;
  checkpoint?: TutorialCheckpoint;
}

export interface LabTutorialDeck {
  id: string;
  labNumber: PortalTabNumber;
  labBadge: string;
  labTitle: string;
  caseTitle: string;
  caseContext: string;
  estimatedMinutes: number;
  steps: TutorialStep[];
}

export const LAB_TUTORIALS: Record<string, LabTutorialDeck> = {
  'lab-1': {
    id: 'lab-1',
    labNumber: 1,
    labBadge: 'Laboratorium 1',
    labTitle: 'Statystyki opisowe i wykres skrzynkowy',
    caseTitle: 'Studium przypadku: Ograniczenia wykresu skrzynkowego w badaniu sprawności uwagi',
    caseContext:
      'Rozważmy badanie sprawności uwagi w próbie N = 300 osób, w którym porównujemy dwie grupy o identycznej średniej arytmetycznej M = 50 pkt oraz identycznym odchyleniu standardowym SD = 14 pkt. Prześledźmy krok po kroku, w jaki sposób sam wykres skrzynkowy może maskować istotne różnice w strukturze rozkładów.',
    estimatedMinutes: 3,
    steps: [
      {
        stepNumber: 1,
        shortTabLabel: '1. Wykres skrzynkowy',
        title: 'Dwie odmienne grupy o zbliżonym obrazie na wykresie skrzynkowym',
        hudControlBadge: 'Warstwy: wyłącznie Wykres skrzynkowy [WŁ.]',
        kpiReadout: 'Grupa A: M = 50, SD = 14  |  Grupa B: M = 50, SD = 14',
        visualKind: 'box-hidden-bimodal',
        presetId: 'bimodal',
        userAction:
          'Wybierz z górnego paska „Scenariusze dydaktyczne → Rozkład dwumodalny vs jednomodalny”, a w lewym panelu wyłącz tymczasowo widoczność warstw „Punkty z szumem (Jitter)” oraz „Wykresy wiolinowe” (ikona oka).',
        caseNarrative:
          'Analizując wyłącznie klasyczny **wykres skrzynkowy (ang. *box plot*)**, obserwujemy w obu grupach bardzo zbliżoną medianę ($Me \\approx 50$) oraz porównywalny rozstęp międzykwartylowy ($IQR$). Na podstawie samej tabeli średnich i odchyleń standardowych oraz wykresu skrzynkowego badacz mógłby błędnie przyjąć, że oba rozkłady mają identyczną strukturę.',
        observation:
          'Wykres skrzynkowy redukuje zbiór danych do pięciu statystyk pozycyjnych Tukeya ($Min, Q_1, Me, Q_3, Max$), nie informując o lokalnym zagęszczeniu obserwacji wewnątrz przedziału międzykwartylowego.',
        checkpoint: {
          prompt:
            'Czy dwie grupy o niemal identycznej średniej arytmetycznej i medianie (M = 50) mogą składać się z odmiennych podpopulacji?',
          options: [
            'Nie — równe wartości średniej i mediany gwarantują jednakowy kształt rozkładu.',
            'Tak — w okolicach średniej może znajdować się niewiele obserwacji, jeżeli próba dzieli się na dwie odrębne podgrupy.',
          ],
          correctIndex: 1,
          feedback:
            'Poprawna odpowiedź. W kolejnym kroku włączenie warstwy gęstości (wykresu wiolinowego) ujawni rzeczywistą strukturę obu grup.',
        },
      },
      {
        stepNumber: 2,
        shortTabLabel: '2. Wykres wiolinowy',
        title: 'Wykres wiolinowy ujawnia dwumodalność i obecność dwóch podgrup',
        hudControlBadge: 'Warstwy: 2. Wykresy wiolinowe [WŁ.]',
        kpiReadout: 'Grupa A: 1 dominanta (50 pkt)  |  Grupa B: 2 dominanty (37 i 63 pkt)',
        visualKind: 'box-violin-reveal',
        presetId: 'bimodal',
        userAction:
          'Włącz widoczność warstwy „2. Wykresy wiolinowe” w lewym panelu sterowania (ikona oka).',
        caseNarrative:
          'Nałożenie jądrowego estymatora gęstości ujawnia istotną różnicę strukturalną: **Grupa A** charakteryzuje się jednomodalnym rozkładem normalnym skupionym wokół $50$ pkt, natomiast **Grupa B** ma **rozkład dwumodalny** — tworzą ją dwie podgrupy (np. osoby początkujące ze skupiskiem ok. $37$ pkt oraz zaawansowane ze skupiskiem ok. $63$ pkt), przy wyraźnym przewężeniu gęstości w okolicach średniej $50$ pkt.',
        observation:
          'Średnia $M = 50$ w Grupie B przypada na obszar niskiej gęstości między dwoma skupiskami — brak wizualizacji rozkładu uniemożliwiłby dostrzeżenie ukrytej zmiennej różnicującej (np. poziomu doświadczenia).',
      },
      {
        stepNumber: 3,
        shortTabLabel: '3. Liczebność próby (N)',
        title: 'Punkty z losowym rozproszeniem (jitter) ukazują liczebność próby',
        hudControlBadge: 'Scenariusz: Wielkość próby N = 100 vs N = 500',
        kpiReadout: 'Grupa A: N = 100  |  Grupa B: N = 500 (pięciokrotnie większa próba)',
        visualKind: 'box-jitter-n',
        presetId: 'sampleSize',
        userAction:
          'Wybierz scenariusz „Wielkość próby: N=100 vs N=500”, włącz warstwę „1. Punkty z szumem losowym (Jitter)” i dostosuj suwak „Szerokość rozproszenia”.',
        caseNarrative:
          'Zarówno sam wykres skrzynkowy, jak i wykres wiolinowy mają jednakową szerokość graficzną dla $N = 15$ i dla $N = 500$ obserwacji. Dopiero nałożenie surowych danych w postaci **punktów z losowym rozproszeniem (ang. *jitter*)** pozwala natychmiast ocenić liczebność grup oraz zidentyfikować pojedyncze **wartości odstające** wykraczające poza wąsy Tukeya $[Q_1 - 1{,}5\\cdot IQR;\; Q_3 + 1{,}5\\cdot IQR]$.',
        observation:
          'Łączenie wykresu skrzynkowego, jądrowego estymatora gęstości i surowych obserwacji (wykres chmurowo-deszczowy, ang. *raincloud plot*) stanowi zalecany współczesny standard wizualizacji w publikacjach psychologicznych.',
      },
      {
        stepNumber: 4,
        shortTabLabel: '4. Zróżnicowanie (SD)',
        title: 'Jednakowa średnia (M = 50) przy znacząco różnej jednorodności grup',
        hudControlBadge: 'Scenariusz: Ta sama średnia (50), różne SD (6 vs 22)',
        kpiReadout: 'Grupa A: SD = 6 (CV = 12%)  |  Grupa B: SD = 22 (CV = 44%)',
        visualKind: 'box-variance-compare',
        presetId: 'variance',
        userAction:
          'Wczytaj scenariusz „Ta sama średnia (50), różne SD (6 vs 22)” i porównaj wartości w dolnej Tabeli Statystyk Opisowych.',
        caseNarrative:
          'Rozważmy dwie grupy dydaktyczne osiągające identyczną średnią końcową $M = 50$ pkt. W Grupie A ($SD = 6$) wyniki są silnie skupione wokół średniej (przeważnie w zakresie $38\\text{–}62$ pkt), co świadczy o wysokiej homogeniczności. W Grupie B ($SD = 22$) rozproszenie jest bardzo duże — obok wyników wysokich ($> 85$ pkt) występują wyniki bardzo niskie ($< 15$ pkt).',
        observation:
          'Zgodnie ze standardem APA 7 średniej arytmetycznej $M$ nie raportuje się samodzielnie — zawsze towarzyszy jej miara dyspersji ($SD$).',
      },
      {
        stepNumber: 5,
        shortTabLabel: '5. Skośność: M a Me',
        title: 'Rozkład prawoskośny: rozbieżność między średnią a medianą',
        hudControlBadge: 'Scenariusz: Rozkład skośny vs symetryczny + Znacznik średniej',
        kpiReadout: 'Symetryczny: M ≈ Me  |  Prawoskośny: Me < M',
        visualKind: 'box-skew-mean-median',
        presetId: 'skewed',
        userAction:
          'Wybierz scenariusz „Rozkład skośny vs symetryczny” i upewnij się, że włączony jest znacznik średniej arytmetycznej na tle linii mediany.',
        caseNarrative:
          'W prawoskośnej Grupie B (rozkład charakterystyczny m.in. dla czasów reakcji lub dochodów) nieliczne wysokie obserwacje w prawym ogonie przesuwają średnią arytmetyczną wyraźnie powyżej mediany ($Me < M$). Mediana ($Me$) oraz rozstęp międzykwartylowy ($IQR$) zachowują odporność na wartości skrajne.',
        observation:
          'Podsumowanie: w rozkładach zbliżonych do symetrycznych raportujemy parę $(M, SD)$, natomiast przy silnej skośności lub wartościach odstających — odporną parę $(Me, IQR)$, poprzedzając analizę wizualizacją danych.',
      },
    ],
  },

  'lab-3': {
    id: 'lab-3',
    labNumber: 3,
    labBadge: 'Laboratorium 3',
    labTitle: 'Rozkłady zmiennych i wykres kwantylowy (Q–Q)',
    caseTitle: 'Studium przypadku: Standaryzacja z (IQ = 129), asymetria rozkładu i wykres Q–Q',
    caseContext:
      'Na przykładzie wyniku diagnostycznego Jana (X = 129 pkt w skali inteligencji Wechslera o parametrach μ = 100 i σ = 15) prześledzimy działanie reguły trzech sigm, przekształcenia standaryzacyjnego z oraz diagnostykę skośności i kurtozy na wykresie kwantylowym Q–Q.',
    estimatedMinutes: 4,
    steps: [
      {
        stepNumber: 1,
        shortTabLabel: '1. Skala IQ i 3σ',
        title: 'Rozkład normalny w skali inteligencji WAIS (μ = 100, σ = 15)',
        hudControlBadge: 'Scenariusz: Iloraz Inteligencji WAIS + Przedziały σ',
        kpiReadout: 'μ ± 1σ (85–115): 68,3%  |  μ ± 2σ (70–130): 95,4%',
        visualKind: 'dist-iq-sigma',
        presetId: 'iq-scale',
        userAction:
          'Wczytaj scenariusz „Iloraz Inteligencji WAIS (μ = 100, σ = 15)” i włącz opcję „Przedziały odchyleń (reguła 3σ)”.',
        caseNarrative:
          'W symetrycznym rozkładzie normalnym średnia, mediana i dominanta pokrywają się w punkcie $100$. Pasma wyznaczone przez odchylenia standardowe bezpośrednio ilustrują normy psychometryczne: około **$68{,}3\\%$** populacji uzyskuje wynik w przedziale $85\\text{–}115$ pkt ($\\mu \\pm 1\\sigma$), a około **$95{,}4\\%$** mieści się w granicach $70\\text{–}130$ pkt ($\\mu \\pm 2\\sigma$).',
        observation:
          'Zmiana parametru $\\mu$ powoduje przesunięcie krzywej wzdłuż osi poziomej bez modyfikacji jej kształtu, natomiast wzrost $\\sigma$ zwiększa szerokość rozkładu i obniża jego wierzchołek.',
      },
      {
        stepNumber: 2,
        shortTabLabel: '2. Standaryzacja z',
        title: 'Analiza przypadku Jana (X = 129 pkt): wynik standaryzowany i centyl',
        hudControlBadge: 'Kalkulator standaryzacji Z [WŁ.] → X = 129, P(X > x)',
        kpiReadout: 'z = (129 − 100) / 15 = +1,93  |  P(X > 129) = 2,66% (97. centyl)',
        visualKind: 'dist-zscore-129',
        presetId: 'iq-scale',
        userAction:
          'W lewym panelu włącz „Kalkulator standaryzacji Z”, wprowadź wartość X = 129 oraz wybierz tryb „Powyżej X (prawy ogon)”.',
        caseNarrative:
          'Po standaryzacji surowy wynik $129$ pkt odpowiada wartości $z = +1{,}93$ — oznacza to położenie niemal dwa odchylenia standardowe powyżej średniej populacyjnej. Zacieniowane pole pod prawym ogonem krzywej wskazuje, że zaledwie około **$2{,}7\\%$** osób w populacji uzyskuje wynik wyższy od wyniku Jana (97. centyl).',
        observation:
          'Przekształcenie $z = (X - \\mu)/\\sigma$ sprowadza zmienne do wspólnej, niemianowanej skali $\\mathcal{N}(0, 1)$, umożliwiając bezpośrednie porównanie wyników tej samej osoby w testach o różnych jednostkach pomiaru.',
      },
      {
        stepNumber: 3,
        shortTabLabel: '3. Skośność dodatnia',
        title: 'Asymetria prawostronna: relacja między Mo, Me i M',
        hudControlBadge: 'Scenariusz: Asymetria prawostronna (γ₁ = +1,20)',
        kpiReadout: 'Porządek miar: Dominanta (Mo) < Mediana (Me) < Średnia (M)',
        visualKind: 'dist-pos-skew',
        presetId: 'positive-skew',
        userAction:
          'Wybierz scenariusz „Asymetria prawostronna (dodatnia): Mo < Mdn < M” i porównaj położenie trzech pionowych linii na wykresie.',
        caseNarrative:
          'Przy dodatniej **skośności** ($\\gamma_1 > 0$, typowej np. dla czasów reakcji lub stężenia kortyzolu) wierzchołek rozkładu (**dominanta $Mo$**) pozostaje po lewej stronie, **średnia arytmetyczna $M$** przesuwa się najdalej w prawo pod wpływem długiego ogona, natomiast **mediana $Me$** zajmuje położenie pośrednie.',
        observation:
          'W rozkładzie lewoskośnym ($\\gamma_1 < 0$, np. w łatwym teście z efektem sufitowym) układ miar odwraca się symetrycznie: $M < Me < Mo$.',
        checkpoint: {
          prompt:
            'W łatwym kolokwium większość studentów uzyskała 38–40 pkt na 40 możliwych, natomiast nieliczne osoby otrzymały ok. 10 pkt. Jaki to typ rozkładu?',
          options: [
            'Rozkład prawoskośny (dodatni), dla którego M > Me.',
            'Rozkład lewoskośny (ujemny, z efektem sufitowym), w którym nieliczne niskie wyniki obniżają średnią (M < Me).',
          ],
          correctIndex: 1,
          feedback:
            'Poprawna odpowiedź. Kierunek skośności określa się zawsze według położenia dłuższego ogona — wydłużony lewy ogon oznacza skośność ujemną (lewostronną) i relację M < Me < Mo.',
        },
      },
      {
        stepNumber: 4,
        shortTabLabel: '4. Kurtoza i ogony',
        title: 'Rozkład leptokurtyczny (γ₂ > 0): jednakowa wariancja przy grubszych ogonach',
        hudControlBadge: 'Scenariusz: Rozkład leptokurtyczny (γ₂ = +2,20)',
        kpiReadout: 'SD = 10 (bez zmian)  |  Podwyższony udział wartości skrajnych w ogonach',
        visualKind: 'dist-kurtosis-tails',
        presetId: 'leptokurtic',
        userAction:
          'Wczytaj scenariusz „Rozkład leptokurtyczny (γ₂ > 0)” i porównaj kształt jego wierzchołka oraz ogonów z rozkładem platykurtycznym.',
        caseNarrative:
          '**Kurtoza nadwyżkowa ($\\gamma_2$)** opisuje stopień koncentracji obserwacji wokół centrum oraz **grubość (ciężkość) ogonów rozkładu**, nie zaś samą wariancję. Przy $\\gamma_2 > 0$ większy odsetek wyników skupia się blisko średniej, lecz jednocześnie rośnie prawdopodobieństwo wystąpienia skrajnych wartości odstających w porównaniu z rozkładem normalnym.',
        observation:
          'Dwa rozkłady mogą charakteryzować się identyczną średnią ($M = 50$) i identycznym odchyleniem standardowym ($SD = 10$), a jednocześnie wyraźnie różnić się częstością występowania obserwacji skrajnych.',
      },
      {
        stepNumber: 5,
        shortTabLabel: '5. Diagnostyka Q–Q',
        title: 'Rozpoznawanie normalności, skośności (łuk „U”) i kurtozy (kształt „S”) na wykresie Q–Q',
        hudControlBadge: 'Panel dolny: Wykres kwantylowy Q–Q',
        kpiReadout: 'Normalny → prosta y = x  |  Skośność → łuk U  |  Kurtoza → kształt S',
        visualKind: 'dist-qq-detective',
        presetId: 'positive-skew',
        userAction:
          'Przejdź do dolnego panelu „Wykres kwantylowy (Q–Q)” i przełącz kolejno scenariusze: Rozkład normalny → Asymetria prawostronna → Rozkład leptokurtyczny.',
        caseNarrative:
          'W programach **jamovi** oraz **R** wykres Q–Q stanowi podstawowe narzędzie oceny założenia normalności reszt:\n- punkty ułożone wzdłuż przekątnej wskazują na **rozkład normalny**,\n- systematyczne wygięcie w **łuk (kształt litery U)** sygnalizuje **skośność**,\n- odchylenie obu krańców w przeciwne strony (**kształt litery S**) wskazuje na niezerową **kurtozę nadwyżkową**.',
        observation:
          'Podsumowanie: wizualna ocena wykresu kwantylowego Q–Q dostarcza pełniejszej informacji diagnostycznej niż sama wartość $p$ w formalnym teście Shapira-Wilka.',
      },
    ],
  },

  'lab-2': {
    id: 'lab-2',
    labNumber: 2,
    labBadge: 'Laboratorium 2',
    labTitle: 'Centralne twierdzenie graniczne (CTG)',
    caseTitle: 'Studium przypadku: Kształtowanie się rozkładu średnich z populacji skośnej i dwumodalnej',
    caseContext:
      'Rozkład czasu reakcji pojedynczych osób w zadaniach poznawczych jest zazwyczaj wyraźnie prawoskośny (μ = 50, σ = 10). Prześledźmy krok po kroku, dlaczego mimo asymetrii populacji rozkład średnich z niezależnych prób losowych dąży do rozkładu normalnego oraz jak zmienia się błąd standardowy SE.',
    estimatedMinutes: 3,
    steps: [
      {
        stepNumber: 1,
        shortTabLabel: '1. Pojedyncza próba',
        title: 'Losowanie pojedynczej próby: od obserwacji indywidualnych do średniej x̄',
        hudControlBadge: 'Przycisk: Losuj 1 próbę (lub klawisz Spacja)',
        kpiReadout: 'Populacja (góra): σ = 10  →  1 średnia z próby x̄ na dolnej osi',
        visualKind: 'clt-skewed-pop',
        presetId: 'normal-n10',
        userAction:
          'Kliknij przycisk „Losuj 1 próbę” (lub naciśnij klawisz Spacja) i zaobserwuj animację obliczania średniej z wylosowanych obserwacji.',
        caseNarrative:
          'Na górnym wykresie losowanych jest $n = 10$ pojedynczych osób badanych (punkty niebieskie). Wartości te ulegają uśrednieniu, a wynikowa **średnia z próby ($\\bar{x}$)** zostaje naniesiona na dolną oś. Dolny wykres nie przedstawia już pojedynczych uczestników — każdy element na dolnym histogramie reprezentuje **wynik jednego niezależnego badania**.',
        observation:
          'Rozkład wyników indywidualnych w populacji (górny panel, rozrzut $\\sigma$) oraz **rozkład z próby dla średniej** (dolny panel, rozrzut $SE$) to dwa odrębne pojęcia statystyczne.',
      },
      {
        stepNumber: 2,
        shortTabLabel: '2. Mała próba (n = 2)',
        title: 'Bardzo mała próba (n = 2): duży błąd losowania próby',
        hudControlBadge: 'Scenariusz 1: n = 2  →  Kliknij „+100 prób”',
        kpiReadout: 'n = 2  →  Błąd standardowy SE = 10 / √2 = 7,07',
        visualKind: 'clt-small-n2',
        presetId: 'normal-n2',
        userAction:
          'Wybierz scenariusz „1. Bardzo mała próba: n = 2”, a następnie kliknij przycisk wielokrotnego losowania „+100 prób” (lub „+1000”).',
        caseNarrative:
          'Gdy każda próba liczy zaledwie $n = 2$ obserwacje, średnia ze wszystkich prób nadal zbiega do prawdziwego parametru $\\mu = 50$ (co ilustruje nieobciążoność średniej jako estymatora), jednak pojedyncze średnie wykazują bardzo duży rozrzut (od ok. $35$ do $65$), ponieważ błąd standardowy wynosi $SE = 7{,}07$.',
        observation:
          'Badanie oparte na bardzo małej próbie obarczone jest dużym błędem losowania próby, przez co uzyskana średnia może znacznie odbiegać od wartości w populacji.',
      },
      {
        stepNumber: 3,
        shortTabLabel: '3. Próba n = 30',
        title: 'Wzrost liczebności do n = 30: pierwiastkowa redukcja błędu standardowego SE',
        hudControlBadge: 'Scenariusz 3: n = 30  →  Kliknij „+1000 prób”',
        kpiReadout: 'n = 30  →  SE = 10 / √30 = 1,83 (prawie czterokrotnie mniejszy rozrzut)',
        visualKind: 'clt-rule-n30',
        presetId: 'normal-n30',
        userAction:
          'Wybierz scenariusz „3. Konwencja metodologiczna: n = 30” i kliknij „+1000 prób”. Porównaj szerokość dolnego rozkładu z rozkładem populacji.',
        caseNarrative:
          'Zróżnicowanie pojedynczych jednostek w populacji pozostaje niezmienione ($\\sigma = 10$), natomiast dolny rozkład średnich próbowych wyraźnie się zawęża, osiągając błąd standardowy **$SE = 1{,}83$**. Zdecydowana większość średnich mieści się wówczas w wąskim przedziale od $46{,}5$ do $53{,}5$.',
        observation:
          'Dalsze dwukrotne zmniejszenie błędu standardowego (z $1{,}83$ do ok. $0{,}91$) wymagałoby czterokrotnego zwiększenia liczebności próby — do $n = 120$.',
        checkpoint: {
          prompt:
            'W jaki sposób zmienią się odchylenie standardowe pojedynczej próby (SD) oraz błąd standardowy średniej (SE) po zwiększeniu próby z n = 25 do n = 100?',
          options: [
            'Zarówno SD, jak i SE zmniejszą się dwukrotnie.',
            'SD próby pozostanie zbliżone do parametru σ populacji (~10), natomiast SE zmniejszy się dwukrotnie (z 2,0 do 1,0).',
          ],
          correctIndex: 1,
          feedback:
            'Poprawna odpowiedź. Odchylenie standardowe SD opisuje zróżnicowanie osób w próbie i stabilizuje się wokół σ, natomiast SE = σ/√n określa precyzję estymacji średniej i maleje dwukrotnie przy czterokrotnym wzroście n.',
        },
      },
      {
        stepNumber: 4,
        shortTabLabel: '4. Populacja skośna',
        title: 'Istota CTG: rozkład normalny średnich z silnie skośnej populacji',
        hudControlBadge: 'Scenariusz 5: Populacja skośna (n = 30)  →  „+1000 prób”',
        kpiReadout: 'Populacja: silnie prawoskośna  |  Rozkład średnich: przybliżenie N(50; 1,83)',
        visualKind: 'clt-medium-n10',
        presetId: 'skewed-n30',
        userAction:
          'Wczytaj scenariusz „5. Populacja skośna (asymetryczna) -> normalny rozkład średnich” i wylosuj „+1000 prób”.',
        caseNarrative:
          'Mimo wyraźnej asymetrii prawostronnej cechy w populacji (górny wykres), rozkład średnich obliczonych dla 30-osobowych prób (dolny wykres) bardzo dokładnie przybliża symetryczną krzywą Gaussa. Wartości skrajne wewnątrz większych prób zostają zrównoważone przez pozostałe obserwacje podczas uśredniania.',
        observation:
          'Dzięki centralnemu twierdzeniu granicznemu parametryczne testy dotyczące średnich (np. test $t$) zachowują odporność na umiarkowaną skośność zmiennej przy odpowiednio dużych próbach.',
      },
      {
        stepNumber: 5,
        shortTabLabel: '5. Populacja dwumodalna',
        title: 'Populacja dwumodalna: dwa skupiska obserwacji a jeden wierzchołek średnich',
        hudControlBadge: 'Scenariusz 7: Populacja dwumodalna (n = 30)  →  „+1000 prób”',
        kpiReadout: 'Populacja: minimum gęstości przy 50  |  Średnie: maksimum dokładnie w μ = 50',
        visualKind: 'clt-bimodal-magic',
        presetId: 'bimodal-n30',
        userAction:
          'Wybierz scenariusz „7. Populacja dwumodalna (bimodalna) -> jeden dzwon średnich” i kliknij „+1000 prób”.',
        caseNarrative:
          'W populacji przedstawionej na górnym wykresie obserwacje wokół wartości $50$ niemal nie występują (rozkład ma dwa skrajne skupiska). Mimo to średnie z 30-osobowych prób losowych tworzą **jeden symetryczny, jednomodalny rozkład skupiony wokół $\\mu = 50$**.',
        observation:
          'Podsumowanie: centralne twierdzenie graniczne uzasadnia stosowanie rozkładu normalnego i rozkładu $t$ Studenta do wnioskowania o średniej populacyjnej niezależnie od wyjściowego kształtu rozkładu w populacji.',
      },
    ],
  },

  'lab-4': {
    id: 'lab-4',
    labNumber: 4,
    labBadge: 'Laboratorium 4',
    labTitle: 'Przedziały ufności i zmienność wartości p',
    caseTitle: 'Studium przypadku: Wielokrotne powtórzenia badania (μ = 50) i częstościowa interpretacja 95% CI',
    caseContext:
      'W symulacji przyjmujemy znany parametr populacji μ = 50 (σ = 10). Prześledźmy zachowanie 95% przedziałów ufności oraz wartości p, gdy kolejne niezależne zespoły badawcze pobierają próby losowe z tej samej populacji.',
    estimatedMinutes: 3,
    steps: [
      {
        stepNumber: 1,
        shortTabLabel: '1. Pojedynczy przedział',
        title: 'Estymacja punktowa i wyznaczenie 95% przedziału ufności',
        hudControlBadge: 'Scenariusz 1 (95% CI, n = 10) → Kliknij „Losuj 1 próbę”',
        kpiReadout: 'Parametr populacji: μ = 50  |  Przedział ufności: x̄ ± t · SE',
        visualKind: 'ci-single-draw',
        presetId: 'ci-95-n10',
        userAction:
          'Kliknij przycisk „Losuj 1 próbę” (lub Spację) i sprawdź na dolnym wykresie, czy poziomy odcinek przedziału ufności przecina pionową linię parametru μ = 50.',
        caseNarrative:
          'Średnia obliczona z pojedynczej próby ($\\bar{x}$) rzadko pokrywa się dokładnie z wartością $\\mu = 50{,}00$. Wyznaczając wokół niej margines błędu $t_{\\alpha/2,\\, df}\\cdot SE$, konstruujemy **przedział ufności**. Przecięcie pionowej linii $\\mu = 50$ oznacza, że przedział pokrył nieznany parametr populacji.',
        observation:
          'Linia prawdziwego parametru $\\mu = 50$ pozostaje stała — w kolejnych badaniach zmianie ulegają wyłącznie granice przedziałów obliczane na podstawie losowych prób.',
      },
      {
        stepNumber: 2,
        shortTabLabel: '2. Pokrycie 95% i błędy',
        title: 'Seria powtórzeń: dlaczego około 1 na 20 przedziałów nie pokrywa μ?',
        hudControlBadge: 'Przycisk: Autolosowanie [Play ▶] (ok. 40–60 prób)',
        kpiReadout: 'Pokrycie empiryczne → dąży do 95%  |  Przedziały chybiające (czerwone) → ~5%',
        visualKind: 'ci-waterfall-95',
        presetId: 'ci-95-n10',
        userAction:
          'Uruchom ciągłe losowanie przyciskiem „Start (Play ▶)” na kilkanaście sekund, obserwując wskaźnik pokrycia empirycznego oraz udział przedziałów oznaczonych na czerwono.',
        caseNarrative:
          'Przeciętnie **1 na 20 przedziałów ($5\\%$)** powstaje na podstawie skrajnej próby losowej i nie obejmuje wartości $\\mu = 50$ (zostaje wyróżniony kolorem **czerwonym**). Dla takiej próby test weryfikujący prawdziwą hipotezę $H_0\\colon \\mu = 50$ daje wynik $p < 0{,}05$, co odpowiada **błędowi I rodzaju** wynikającemu wyłącznie ze zmienności próbkowania.',
        observation:
          'Częstościowy sens pojęcia „95% poziom ufności” dotyczy niezawodności samej procedury estymacji w długim szeregu powtórzeń — około $95\%$ tak konstruowanych przedziałów pokrywa stały parametr $\\mu$.',
        checkpoint: {
          prompt:
            'W pojedynczym badaniu uzyskano 95% przedział ufności równy [47,2; 53,8]. Która interpretacja jest poprawna w statystyce częstościowej?',
          options: [
            'Parametr μ zmienia losowo swoją wartość i w 95% przypadków przyjmuje wartości z zakresu od 47,2 do 53,8.',
            'Przedział wyznaczono procedurą, która w 95% powtórzeń badania pokrywa stały parametr μ; wyznacza on zakres wartości parametru zgodnych z zebranymi danymi.',
          ],
          correctIndex: 1,
          feedback:
            'Poprawna odpowiedź. Parametr populacyjny μ jest stałą wielkością — losowa jest próba, a w konsekwencji granice konstruowanego przedziału ufności.',
        },
      },
      {
        stepNumber: 3,
        shortTabLabel: '3. Większa próba (n = 50)',
        title: 'Zwiększenie próby z n = 10 do n = 50: wyższa precyzja przy stałym pokryciu 95%',
        hudControlBadge: 'Scenariusz 5: Duża próba 95% CI przy n = 50',
        kpiReadout: 'SE maleje z 3,16 do 1,41  |  Nominalne pokrycie nadal wynosi 95%',
        visualKind: 'ci-narrow-n50',
        presetId: 'ci-95-n50',
        userAction:
          'Wczytaj scenariusz „5. Duża próba: 95% CI przy n = 50” i wygeneruj kilkadziesiąt kolejnych prób.',
        caseNarrative:
          'Zwiększenie liczebności próby ponad dwukrotnie zawęża szerokość przedziałów ufności (znacznie poprawiając precyzję oszacowania), podczas gdy odsetek przedziałów niepokrywających $\\mu$ nadal oscyluje wokół **$5\\%$**. Wynika to z równoczesnego zmniejszenia rozrzutu samych średnich $\\bar{x}$ wokół parametru $\\mu$.',
        observation:
          'Zwiększenie liczebności próby $n$ podnosi precyzję estymacji (zwęża przedział ufności) przy zachowaniu tego samego nominalnego poziomu ufności $95\\%$.',
      },
      {
        stepNumber: 4,
        shortTabLabel: '4. Poziom 80% a 99%',
        title: 'Kompromis między poziomem ufności (1 − α) a szerokością przedziału',
        hudControlBadge: 'Suwak Poziom ufności: porównaj 80%, 95% i 99% na tych samych danych',
        kpiReadout: '80% CI: węższe (ok. 20% chybień)  |  99% CI: szersze (ok. 1% chybień)',
        visualKind: 'ci-tradeoff-80-99',
        presetId: 'ci-99-n10',
        userAction:
          'Zmieniaj położenie suwaka „Poziom ufności (1 − α)” między wartościami 80%, 95% i 99%, obserwując natychmiastową zmianę szerokości i statusu pokrycia już wylosowanych przedziałów.',
        caseNarrative:
          'Przy **stałej liczebności próby $n$** występuje ścisły kompromis: ograniczenie ryzyka błędu (np. do $1\\%$ przy $99\\%$ przedziale ufności) wymaga poszerzenia przedziału, czyli zmniejszenia precyzji oszacowania. Jednoczesne uzyskanie wysokiego poziomu ufności i wąskiego przedziału jest możliwe wyłącznie poprzez zwiększenie liczebności próby $n$.',
        observation:
          'Konwencjonalny poziom $95\\%$ stanowi przyjęty w naukach behawioralnych kompromis pomiędzy precyzją oszacowania a akceptowalnym ryzykiem błędu ($5\\%$).',
      },
      {
        stepNumber: 5,
        shortTabLabel: '5. Zmienność wartości p',
        title: 'Związek przedziału ufności z wartością p („taniec wartości p”)',
        hudControlBadge: 'Panel dolny: Podsumowanie i rozkład wartości p',
        kpiReadout: '95% CI nie zawiera μ₀ = 50  ⇔  p < 0,05',
        visualKind: 'ci-pvalue-dance',
        presetId: 'ci-95-n10',
        userAction:
          'Przeanalizuj w dolnym panelu podsumowania rozkład wartości p uzyskiwanych w kolejnych losowanych próbach przy prawdziwej hipotezie H₀: μ = 50.',
        caseNarrative:
          'W kolejnych replikacjach badania prowadzonych na tej samej populacji wartość $p$ podlega bardzo dużej zmienności próbowej (przy prawdziwej $H_0$ ma rozkład jednostajny na przedziale $[0, 1]$). Jednocześnie zachodzi ścisła równoważność matematyczna: **dwustronny 95% przedział ufności wyklucza wartość $\\mu_0 = 50$ wtedy i tylko wtedy, gdy dwustronny test daje wynik $p < 0{,}05$**.',
        observation:
          'Podsumowanie: raportowanie przedziału ufności obok wartości $p$ (standard APA 7) dostarcza kluczowej informacji o precyzji pomiaru, której brakuje w samej decyzji dychotomicznej $p < 0{,}05$.',
      },
    ],
  },

  'lab-5': {
    id: 'lab-5',
    labNumber: 5,
    labBadge: 'Laboratorium 5',
    labTitle: 'Porównanie dwóch średnich i moc statystyczna',
    caseTitle: 'Studium przypadku: Projektowanie eksperymentu klinicznego i kontrola błędów α oraz β',
    caseContext:
      'Rozważmy eksperyment oceniający skuteczność nowej interwencji poznawczo-behawioralnej w redukcji lęku egzaminacyjnego, przy założeniu umiarkowanego efektu populacyjnego d = 0,50. Prześledźmy wzajemne relacje między rozkładami H₀ i H₁, poziomem istotności α, błędem II rodzaju β oraz mocą statystyczną testu.',
    estimatedMinutes: 4,
    steps: [
      {
        stepNumber: 1,
        shortTabLabel: '1. Rozkłady H₀ i H₁',
        title: 'Punkt wyjścia: umiarkowany efekt (d = 0,50) przy próbie n = 30 na grupę',
        hudControlBadge: 'Scenariusz: Średni efekt (d = 0,50), n = 30 na grupę',
        kpiReadout: 'α = 5,0%  |  Błąd II rodzaju β ≈ 52%  |  Moc statystyczna (1 − β) ≈ 48%',
        visualKind: 'ttest-signal-noise',
        presetId: 'standard-power',
        userAction:
          'Wczytaj scenariusz „Średni efekt (d = 0,50), n = 30 na grupę” i przeanalizuj oba nakładające się rozkłady oraz Macierz Decyzji pod wykresem.',
        caseNarrative:
          'Krzywa szara po lewej przedstawia rozkład statystyki przy prawdziwej **hipotezie zerowej ($H_0$, brak efektu)**, natomiast krzywa kolorowa po prawej odpowiada **hipotezie alternatywnej ($H_1$, rzeczywisty efekt $d = 0{,}50$)**. Pionowe linie wyznaczają wartości krytyczne $t_{\\text{kryt}}$ odcinające łącznie $5\\%$ w ogonach $H_0$. Przy liczebności $n = 30$ osób na grupę moc statystyczna wynosi zaledwie **$48\\%$**, co oznacza prawdopodobieństwo wykrycia efektu niższe niż $0{,}50$.',
        observation:
          'W tak zaprojektowanym badaniu ponad połowa ($\\beta \\approx 52\\%$) poprawnie przeprowadzonych eksperymentów zakończy się wynikiem $p \\ge 0{,}05$ i błędnym wnioskiem o braku skuteczności interwencji.',
      },
      {
        stepNumber: 2,
        shortTabLabel: '2. Prawdziwa H₀ (d = 0)',
        title: 'Brak rzeczywistego efektu (d = 0,00): mechanizm błędu I rodzaju',
        hudControlBadge: 'Scenariusz: Hipoteza zerowa jest prawdziwa (d = 0,00)',
        kpiReadout: 'd = 0,00  →  Rozkłady H₀ i H₁ pokrywają się  |  P(p < 0,05 | H₀) = α = 5%',
        visualKind: 'ttest-alpha-trap',
        presetId: 'null-effect',
        userAction:
          'Wybierz scenariusz „Hipoteza zerowa jest prawdziwa (d = 0,00)” i kilkukrotnie użyj przycisku „Wylosuj nową próbę empiryczną”.',
        caseNarrative:
          'W sytuacji braku różnicy w populacji ($d = 0$) rozkład $H_1$ pokrywa się z rozkładem $H_0$. Mimo braku działania interwencji przeciętnie w $5\\%$ niezależnych powtórzeń (1 na 20 badań) losowa próba przekroczy wartość krytyczną $|t| > t_{\\text{kryt}}$, generując wynik $p < 0{,}05$ — jest to **błąd I rodzaju ($\\alpha$)**.',
        observation:
          'Jeżeli 20 niezależnych zespołów przetestuje nieskuteczną interwencję przy $\\alpha = 0{,}05$, przeciętnie jedno badanie wykaże wynik istotny statystycznie wyłącznie wskutek zmienności losowej.',
      },
      {
        stepNumber: 3,
        shortTabLabel: '3. Zaostrzenie α = 0,01',
        title: 'Konsekwencje przyjęcia progu α = 0,01: spadek α kosztem wzrostu β',
        hudControlBadge: 'Scenariusz: Rygorystyczne α = 0,01 (d = 0,50, n = 40)',
        kpiReadout: 'α maleje do 1%  →  Wartość krytyczna przesuwa się w prawo  →  β wzrasta',
        visualKind: 'ttest-strict-alpha',
        presetId: 'strict-alpha',
        userAction:
          'Wybierz scenariusz „Rygorystyczne α = 0,01” (lub zmień poziom istotności α z 0,05 na 0,01 w panelu sterowania).',
        caseNarrative:
          'Obniżenie poziomu istotności z $\\alpha = 0{,}05$ do $\\alpha = 0{,}01$ przesuwa progi krytyczne dalej w ogony rozkładu $H_0$. Ogranicza to ryzyko błędu I rodzaju, jednak znaczna część rozkładu $H_1$ znajduje się wówczas poniżej progu krytycznego — co powoduje wyraźny **wzrost ryzyka błędu II rodzaju ($\\beta$)** i spadek mocy testu.',
        observation:
          'Przy ustalonej liczebności próby między ryzykiem błędu I rodzaju ($\\alpha$) a ryzykiem błędu II rodzaju ($\\beta$) zachodzi ścisła zależność odwrotna.',
        checkpoint: {
          prompt:
            'Która metoda pozwala jednocześnie utrzymać niski poziom błędu I rodzaju (α = 0,05) oraz ograniczyć błąd II rodzaju (β ≤ 0,10)?',
          options: [
            'Zwiększenie liczebności próby n w obu grupach, co zmniejsza błąd standardowy i rozdziela rozkłady H₀ oraz H₁.',
            'Selektywne wykluczenie części obserwacji po sprawdzeniu wyników testu.',
          ],
          correctIndex: 0,
          feedback:
            'Poprawna odpowiedź. Zwiększenie liczebności próby N (obok poprawy rzetelności pomiaru) jest metodologicznie uprawnionym sposobem jednoczesnego zwiększenia precyzji i mocy testu.',
        },
      },
      {
        stepNumber: 4,
        shortTabLabel: '4. Moc > 90% (n = 86)',
        title: 'Badanie o wysokiej mocy statystycznej: n = 86 osób na grupę',
        hudControlBadge: 'Scenariusz: Wysoka moc statystyczna (n = 86 na grupę)',
        kpiReadout: 'd = 0,50, n = 86 (N = 172)  →  Moc statystyczna (1 − β) = 90,3%',
        visualKind: 'ttest-power-n86',
        presetId: 'high-power',
        userAction:
          'Wczytaj scenariusz „Wysoka moc statystyczna (1 − β > 90%): n = 86 na grupę”, a następnie przełącz oś poziomą między widokiem „Skala statystyki t” a „Skala wielkości efektu d”.',
        caseNarrative:
          'Porównanie obu skal osi ilustruje mechanizm działania dużej próby: na **skali wielkości efektu $d$** oba rozkłady (wokół $0$ i wokół $0{,}50$) ulegają wyraźnemu zawężeniu, niemal całkowicie przestając się nakładać. Na **skali statystyki $t$** cały rozkład $H_1$ przesuwa się znacznie powyżej progu krytycznego $t_{\\text{kryt}} = 1{,}97$.',
        observation:
          'Przy liczebności $n = 86$ osób na grupę badanie zapewnia ponad $90\\%$ prawdopodobieństwa wykrycia efektu populacyjnego wielkości $d = 0{,}50$.',
      },
      {
        stepNumber: 5,
        shortTabLabel: '5. Test jednostronny',
        title: 'Hipoteza kierunkowa (test jednostronny): warunki stosowania i wpływ na moc',
        hudControlBadge: 'Scenariusz: Hipoteza kierunkowa (test jednostronny)',
        kpiReadout: 'Obszar α = 5% w jednym ogonie  →  Niższe t_kryt (1,67 wobec 2,00)',
        visualKind: 'ttest-one-sided',
        presetId: 'one-sided-advantage',
        userAction:
          'Wybierz scenariusz „Hipoteza kierunkowa (test jednostronny)”, a następnie przełącz tryb na „Dwustronny” w lewym panelu, porównując uzyskiwaną moc testu.',
        caseNarrative:
          'Skoncentrowanie całego poziomu istotności $\\alpha = 0{,}05$ w jednym, teoretycznie uzasadnionym ogonie obniża wartość krytyczną z ok. $2{,}00$ do $1{,}67$, zwiększając moc statystyczną testu. Zastosowanie testu jednostronnego jest jednak metodologicznie dopuszczalne wyłącznie pod warunkiem zadeklarowania kierunku hipotezy *a priori* (przed zebraniem danych).',
        observation:
          'Podsumowanie: w dolnej części symulatora karta „Procedura obliczeniowa krok po kroku” prezentuje pełne podstawienie do wzorów statystycznych dla bieżącej wylosowanej próby.',
      },
    ],
  },

  'lab-5-power': {
    id: 'lab-5-power',
    labNumber: 5,
    labBadge: 'Laboratorium 5 (Analiza mocy)',
    labTitle: 'Planowanie wielkości próby i konsekwencje niskiej mocy statystycznej',
    caseTitle: 'Studium przypadku: Niewystarczająca moc statystyczna i przeszacowanie wielkości efektu',
    caseContext:
      'W badaniach psychologicznych wiele istotnych teoretycznie efektów ma niewielką lub umiarkowaną wielkość (np. d = 0,30). Zbadajmy w symulatorze konsekwencje przeprowadzenia eksperymentu na zbyt małej próbie (n = 14 na grupę) — zarówno dla ryzyka błędu II rodzaju, jak i dla obciążenia publikowanych wielkości efektu.',
    estimatedMinutes: 3,
    steps: [
      {
        stepNumber: 1,
        shortTabLabel: '1. Próba n = 14',
        title: 'Badanie o niewystarczającej mocy statystycznej (n = 14 przy d = 0,30)',
        hudControlBadge: 'Scenariusz: Niewystarczająca moc (n = 14, d = 0,30)',
        kpiReadout: 'Moc (1 − β) ≈ 12%  |  Ryzyko błędu II rodzaju β ≈ 88%',
        visualKind: 'power-underpowered-n14',
        presetId: 'underpowered',
        userAction:
          'W Laboratorium 5 wybierz scenariusz „Niewystarczająca moc: mała próba (n = 14) przy małym efekcie (d = 0,30)”.',
        caseNarrative:
          'Przy liczebności $n = 14$ osób na grupę ($N = 28$ łącznie) rozkłady $H_0$ i $H_1$ pokrywają się w przeważającej części. Prawdopodobieństwo wykrycia istniejącego w populacji efektu wynosi zaledwie około **$12\\%$** — niemal dziewięć na dziesięć badań zakończy się wynikiem fałszywie negatywnym ($p \\ge 0{,}05$).',
        observation:
          'Realizacja badań o skrajnie niskiej mocy statystycznej jest nie tylko błędem metodologicznym, lecz również naruszeniem zasad etyki badawczej (nieefektywne angażowanie uczestników).',
      },
      {
        stepNumber: 2,
        shortTabLabel: '2. Przeszacowanie efektu',
        title: 'Zjawisko przeszacowania efektu (tzw. klątwa zwycięzcy, ang. winner’s curse)',
        hudControlBadge: 'Widok osi: Skala wielkości efektu d + losowanie prób',
        kpiReadout: 'Prawdziwe δ = 0,30  |  Próg istotności przy n = 14: d_obs > 0,78',
        visualKind: 'power-winner-curse',
        presetId: 'underpowered',
        userAction:
          'Przełącz widok osi poziomej na „Skala wielkości efektu d” i odczytaj położenie pionowej linii progu istotności dla n = 14.',
        caseNarrative:
          'Na skali $d$ próg istotności $p < 0{,}05$ przy $n = 14$ przypada dopiero na wartość **$d_{\\text{obs}} \\approx 0{,}78$**. Oznacza to, że jedyne badania na tak małej próbie, które przekroczą próg istotności i zostaną opublikowane (wskutek błędu publikacyjnego), **muszą przeszacować prawdziwy efekt populacyjny ($\\delta = 0{,}30$) ponad dwuipółkrotnie** (błąd wielkości, ang. *Type M error*).',
        observation:
          'Mechanizm ten tłumaczy, dlaczego w wieloośrodkowych replikacjach wysokiej mocy (np. *Open Science Collaboration*, 2015) obserwowane wielkości efektów były przeciętnie o połowę mniejsze niż w pierwotnych publikacjach.',
      },
      {
        stepNumber: 3,
        shortTabLabel: '3. Analiza mocy a priori',
        title: 'Wyznaczanie wymaganej liczebności próby dla mocy 80% przy d = 0,30',
        hudControlBadge: 'Suwak Liczebność grupy (n): zwiększaj aż Moc ≥ 80%',
        kpiReadout: 'Dla d = 0,30 i mocy 80% wymagane jest n = 176 na grupę (N = 352)',
        visualKind: 'power-sesoi-target',
        presetId: 'underpowered',
        userAction:
          'Pozostaw wartość d = 0,30 i przesuwaj suwak „Liczebność pojedynczej grupy (n)” w prawo, obserwując wskaźnik mocy statystycznej (1 − β) aż do przekroczenia 80%.',
        caseNarrative:
          'Minimalny zalecany standard mocy $80\\%$ dla dwustronnego testu $t$ przy efekcie $d = 0{,}30$ zostaje osiągnięty dopiero przy **$n = 176$ osobach na grupę** ($N = 352$ łącznie). Jeżeli ograniczenia organizacyjne pozwalają zrekrutować wyłącznie np. $n = 50$ osób na grupę, analiza czułości wskazuje, że badanie posiada moc $80\\%$ jedynie dla efektów $d \\ge 0{,}57$.',
        observation:
          'Analizę mocy przeprowadza się zawsze *a priori* (przed rozpoczęciem zbierania danych) w oparciu o uzasadnioną teoretycznie najmniejszą interesującą wielkość efektu (SESOI).',
      },
      {
        stepNumber: 4,
        shortTabLabel: '4. Standard 90%–95%',
        title: 'Uzasadnienie standardu mocy 90%–95% w badaniach replikacyjnych',
        hudControlBadge: 'Scenariusz: Wysoka moc (n = 86 dla d = 0,50 → moc 90%)',
        kpiReadout: 'Moc 80% → β = 20%  |  Moc 90% → β = 10% (dwukrotnie niższe ryzyko przeoczenia)',
        visualKind: 'power-80-vs-90',
        presetId: 'high-power',
        userAction:
          'Wczytaj scenariusz „Wysoka moc statystyczna (n = 86 na grupę)” i przeanalizuj niewielkie rozproszenie estymatorów d wokół parametru 0,50.',
        caseNarrative:
          'W serii dwóch niezależnych badań o mocy $80\\%$ prawdopodobieństwo uzyskania wyniku istotnego w obu powtórzeniach wynosi jedynie $0{,}80^2 = 64\\%$ (ponad jedna trzecia serii daje rozbieżne rezultaty). Podniesienie mocy do **$90\\%\\text{–}95\\%$** redukuje ryzyko błędu II rodzaju poniżej $10\\%$ i zwiększa stabilność oszacowania wielkości efektu.',
        observation:
          'Podsumowanie: planowanie liczebności próby *a priori* stanowi podstawowy warunek rzetelnego projektowania badań empirycznych i prac dyplomowych.',
      },
    ],
  },

  'lab-6': {
    id: 'lab-6',
    labNumber: 6,
    labBadge: 'Laboratorium 6',
    labTitle: 'Korelacja liniowa i wspólna wariancja',
    caseTitle: 'Studium przypadku: Korelacja r Pearsona, współczynnik determinacji R² i wpływ obserwacji odstających',
    caseContext:
      'Prześledzimy interpretację kierunku i siły korelacji liniowej, relację między współczynnikiem r a udziałem wspólnej wariancji R² na diagramie Venna oraz wrażliwość współczynnika r Pearsona na pojedynczą wartość odstającą.',
    estimatedMinutes: 3,
    steps: [
      {
        stepNumber: 1,
        shortTabLabel: '1. Kierunek i siła r',
        title: 'Silna korelacja ujemna (r = −0,75): interpretacja wykresu rozrzutu',
        hudControlBadge: 'Scenariusz 3: Silna korelacja ujemna (r = −0,75, n = 35)',
        kpiReadout: 'r = −0,75  |  p < 0,001  |  Opadająca prosta regresji MNK',
        visualKind: 'corr-negative-amas',
        presetId: 'strong-negative',
        userAction:
          'Wybierz scenariusz „3. Silna korelacja ujemna (r = -0,75, n = 35)” i włącz w lewym panelu opcję „Pokaż odcinki reszt (błędów)”.',
        caseNarrative:
          'Analogicznie do relacji między lękiem matematycznym ($X$) a wynikiem testu ze statystyki ($Y$), wyższym wartościom zmiennej na osi poziomej towarzyszą przeciętnie niższe wartości na osi pionowej ($r < 0$). Pionowe odcinki reszt obrazują odchylenie każdej obserwacji od prostej regresji.',
        observation:
          'Znak współczynnika korelacji ($+$ lub $-$) określa wyłącznie kierunek zależności, natomiast o jej sile decyduje wartość bezwzględna $|r|$ — zatem korelacja $r = -0{,}75$ jest silniejsza niż $r = +0{,}60$.',
      },
      {
        stepNumber: 2,
        shortTabLabel: '2. Diagram Venna i R²',
        title: 'Współczynnik determinacji R²: różnica między r a odsetkiem wspólnej wariancji',
        hudControlBadge: 'Scenariusz 1 (r = 0,70)  →  Diagram Venna R² po prawej',
        kpiReadout: 'r = 0,70  →  Wspólna wariancja R² = 49%  |  r = 0,50  →  R² = 25%',
        visualKind: 'corr-venn-r2',
        presetId: 'strong-positive',
        userAction:
          'Wczytaj scenariusz „1. Silna korelacja dodatnia (r = 0,70)” i ustaw suwak „Docelowa korelacja r” na 0,50, obserwując pole części wspólnej na diagramie Venna.',
        caseNarrative:
          'Bezpośrednie utożsamianie wartości $r$ z odsetkiem wspólnej zmienności stanowi częsty błąd interpretacyjny. Przy korelacji $r = 0{,}50$ **współczynnik determinacji ($R^2 = r^2$)** wynosi zaledwie **$25\\%$** — pozostałe $75\\%$ wariancji zmiennej $Y$ pozostaje niewyjaśnione przez liniową relację z $X$.',
        observation:
          'W raportach zgodnych ze standardem APA 7 interpretację współczynnika $r$ warto uzupełniać o wartość $R^2$ wyrażoną w procentach wspólnej wariancji.',
      },
      {
        stepNumber: 3,
        shortTabLabel: '3. Brak związku (r = 0)',
        title: 'Brak zależności liniowej: bezkierunkowa chmura punktów i pozioma linia trendu',
        hudControlBadge: 'Scenariusz 4: Brak zależności liniowej (r = 0,00, n = 35)',
        kpiReadout: 'r = 0,00  |  R² = 0,0%  |  p = 1,000 (brak podstaw do odrzucenia H₀)',
        visualKind: 'corr-zero-cloud',
        presetId: 'zero-correlation',
        userAction:
          'Wybierz scenariusz „4. Brak zależności liniowej (r = 0,00, n = 35)” i zwróć uwagę na poziomą linię regresji oraz rozdzielone koła wariancji na diagramie Venna.',
        caseNarrative:
          'Przy $r = 0$ znajomość wartości zmiennej $X$ nie poprawia liniowej predykcji zmiennej $Y$ względem jej średniej arytmetycznej $\\bar{y}$, a pola wariancji obu zmiennych są całkowicie rozłączne ($R^2 = 0\\%$).',
        observation:
          'Stan ten stanowi punkt odniesienia do analizy wrażliwości współczynnika $r$ Pearsona na pojedynczą obserwację skrajną w kolejnym etapie.',
      },
      {
        stepNumber: 4,
        shortTabLabel: '4. Wartość odstająca',
        title: 'Wpływ pojedynczej obserwacji odstającej na r Pearsona i wartość p',
        hudControlBadge: 'Kliknij obszar wykresu w prawym górnym rogu (X ≈ 92, Y ≈ 92)',
        kpiReadout: 'Chmura r = 0,00 + 1 obserwacja skrajna  →  r > +0,50 (p < 0,005)',
        visualKind: 'corr-outlier-sabotage',
        presetId: 'outlier-effect',
        userAction:
          'Kliknij w prawy górny róg wykresu rozrzutu (lub wybierz „Scenariusz 5: Pozorna korelacja wywołana wartością odstającą”), a następnie przeciągnij dodany punkt do prawego dolnego rogu.',
        caseNarrative:
          'Mimo braku jakiejkolwiek zależności w głównej grupie $25$ obserwacji ($r = 0$), pojedynczy punkt skrajny o współrzędnych $(92, 92)$ silnie oddziałuje na równanie najmniejszych kwadratów, generując pozornie wysoce istotną korelację dodatnią. Przesunięcie tego samego punktu do współrzędnych $(92, 8)$ natychmiast odwraca znak współczynnika $r$ na ujemny.',
        observation:
          'Zjawisko to ilustruje czwarty zbiór Kwartetu Anscombe’a i uzasadnia bezwzględną konieczność inspekcji wykresu rozrzutu przed interpretacją współczynnika $r$ Pearsona.',
        checkpoint: {
          prompt:
            'Jak należy postąpić, gdy na wykresie rozrzutu zidentyfikujemy pojedynczą obserwację odstającą, która nie wynika z błędu rejestracji danych?',
          options: [
            'Usunąć obserwację ze zbioru danych bez odnotowania tej decyzji w raporcie badawczym.',
            'Przeprowadzić analizę wrażliwości (raportując wyniki z obserwacją i bez niej) oraz rozważyć odporne współczynniki rangowe ρ Spearmana lub τ Kendalla.',
          ],
          correctIndex: 1,
          feedback:
            'Poprawna odpowiedź. Przejrzysta analiza wrażliwości oraz zastosowanie odpornych miar rangowych zabezpieczają rzetelność i odtwarzalność wnioskowania.',
        },
      },
      {
        stepNumber: 5,
        shortTabLabel: '5. Słabe r a duże N',
        title: 'Słaba korelacja (r = 0,22) w dużej próbie (n = 150): istotność a siła efektu',
        hudControlBadge: 'Scenariusz 2: Słaby związek istotny statystycznie (r = 0,22, n = 150)',
        kpiReadout: 'r(148) = 0,22; p = 0,007 (wynik istotny)  |  R² = 4,8%',
        visualKind: 'corr-weak-large-n',
        presetId: 'weak-large-n',
        userAction:
          'Wczytaj scenariusz „2. Słaby związek istotny statystycznie (r = 0,22, n = 150)” i porównaj niską wartość p z niewielką częścią wspólną kół na diagramie Venna.',
        caseNarrative:
          'W próbie liczącej $N = 150$ osób nawet silnie rozproszony układ punktów o korelacji $r = 0{,}22$ osiąga istotność statystyczną na poziomie $p < 0{,}01$. Związek jest wprawdzie nieprzypadkowy, jednak wyjaśnia poniżej **$5\\%$ wspólnej wariancji** ($R^2 = 0{,}048$).',
        observation:
          'Podsumowanie: w interpretacji analiz korelacyjnych należy wyraźnie oddzielać istotność statystyczną ($p$) od wielkości efektu i znaczenia praktycznego ($r$ oraz $R^2$).',
      },
    ],
  },

  'lab-7': {
    id: 'lab-7',
    labNumber: 7,
    labBadge: 'Laboratorium 7',
    labTitle: 'Regresja liniowa prosta (2D) i wielokrotna (3D)',
    caseTitle: 'Studium przypadku: Od prostej MNK (2D) do płaszczyzny 3D, współliniowości (VIF) i odległości Cooka',
    caseContext:
      'Modelujemy przewidywany wynik egzaminu (Y) na podstawie średniej długości snu (X₁) oraz poziomu stresu (X₂). Prześledzimy interpretację geometryczną regresji w 2D i 3D, wpływ współliniowości predyktorów i obserwacji wpływowych oraz strukturę tabeli wyników w standardzie APA 7.',
    estimatedMinutes: 4,
    steps: [
      {
        stepNumber: 1,
        shortTabLabel: '1. Prosta MNK (2D)',
        title: 'Regresja liniowa prosta (2D): minimalizacja sumy kwadratów reszt',
        hudControlBadge: 'Scenariusz 2: Czas nauki → Średnia ocen (2D, 1 predyktor)',
        kpiReadout: 'Tryb 2D  |  Ŷ = b₀ + b₁X₁  |  β₁ = r (dla jednego predyktora)',
        visualKind: 'reg-2d-ols',
        presetId: 'study-grades-simple',
        userAction:
          'Wczytaj scenariusz „2. Czas nauki → Średnia ocen (2D, 1 predyktor)” i zwróć uwagę na pionowe odcinki reszt między obserwacjami a prostą regresji.',
        caseNarrative:
          'W modelu z jednym predyktorem **metoda najmniejszych kwadratów (MNK)** wyznacza wyraz wolny $b_0$ oraz współczynnik nachylenia $b_1$ tak, aby zminimalizować sumę kwadratów błędów predykcji ($\\sum e_i^2$). W przypadku regresji prostej standaryzowany współczynnik regresji $\\beta_1$ jest dokładnie równy współczynnikowi korelacji $r$ Pearsona.',
        observation:
          'Błąd standardowy estymacji ($s_e$) określa przeciętną wielkość błędu prognozy modelu $\\hat{Y}$ wyrażoną w oryginalnych jednostkach zmiennej wyjaśnianej.',
      },
      {
        stepNumber: 2,
        shortTabLabel: '2. Płaszczyzna 3D',
        title: 'Regresja wielokrotna w 3D: płaszczyzna regresji dla dwóch predyktorów',
        hudControlBadge: 'Scenariusz 1: Sen i stres → Wynik egzaminu (3D)  →  Obróć scenę',
        kpiReadout: 'Ŷ = b₀ + b₁(Sen) + b₂(Stres)  |  b₁ > 0 (dodatnie), b₂ < 0 (ujemne)',
        visualKind: 'reg-3d-plane',
        presetId: 'sleep-stress-exam',
        userAction:
          'Wybierz scenariusz „1. Sen i stres → Wynik egzaminu (3D)”, a następnie obróć scenę 3D za pomocą myszy (lub dotyku), obserwując nachylenie płaszczyzny wzdłuż osi obu predyktorów.',
        caseNarrative:
          'W **regresji wielokrotnej** prosta regresji uogólnia się do płaszczyzny w przestrzeni trójwymiarowej. Wzdłuż osi `Godziny snu` (przy stałym poziomie stresu) płaszczyzna wznosi się ku górze ($b_1 > 0$), natomiast wzdłuż osi `Poziom stresu` (przy stałej długości snu) opada w dół ($b_2 < 0$).',
        observation:
          'Geometrycznie objaśnia to kluczową zasadę interpretacji: współczynnik $b_1$ oznacza oczekiwaną zmianę $\\hat{Y}$ przy wzroście $X_1$ o 1 jednostkę *przy statystycznej kontroli (stałej wartości) zmiennej $X_2$*.',
      },
      {
        stepNumber: 3,
        shortTabLabel: '3. Współliniowość (VIF)',
        title: 'Współliniowość predyktorów (r_X1X2 = 0,90): niestabilność płaszczyzny i wzrost VIF',
        hudControlBadge: 'Scenariusz 3: Efekt współliniowości (VIF > 5)  →  Widok z góry',
        kpiReadout: 'r(X₁, X₂) = 0,90  →  VIF = 5,26  →  Zawyżone błędy standardowe SE(b)',
        visualKind: 'reg-vif-explosion',
        presetId: 'multicollinearity-demo',
        userAction:
          'Wczytaj scenariusz „3. Efekt współliniowości (Wysoki VIF > 5)” i obróć wykres 3D do widoku z góry na płaszczyznę (X₁, X₂). Następnie zwiększ suwak „Korelacja predyktorów” do 0,95.',
        caseNarrative:
          'Widok na podstawę wykresu 3D pokazuje, że silnie skorelowane predyktory `Praca własna` i `Czas z podręcznikiem` ($r = 0{,}90$) skupiają obserwacje w wąskim paśmie wzdłuż przekątnej. W konsekwencji estymacja nachylenia płaszczyzny w kierunku prostopadłym staje się wysoce niestabilna. W tabeli wyników objawia się to wysokim **czynnikiem rozdęcia wariancji ($VIF > 5$)**, zawyżonymi błędami standardowymi $SE(b)$ oraz brakiem istotności pojedynczych predyktorów mimo wysokiego $R^2$ całego modelu.',
        observation:
          'Do jednego modelu regresji nie należy włączać redundantnych wskaźników mierzących ten sam konstrukt — diagnostyka współliniowości ($VIF < 5$) powinna zawsze poprzedzać interpretację współczynników.',
        checkpoint: {
          prompt:
            'Cały model regresji jest wysoce istotny (F ma p < 0,001, R² = 0,48), jednak w tabeli współczynników żaden z dwóch predyktorów nie jest istotny (oba mają p > 0,20), a VIF = 11,2. Jaka jest najbardziej prawdopodobna przyczyna?',
          options: [
            'Silna współliniowość (redundancja) predyktorów, która zawyżyła błędy standardowe SE(b).',
            'Nadmierna moc statystyczna w badanej próbie.',
          ],
          correctIndex: 0,
          feedback:
            'Poprawna odpowiedź. Istotne dopasowanie całego modelu przy jednoczesnym braku istotności indywidualnych predyktorów i wysokim czynniku VIF jest charakterystycznym objawem współliniowości.',
        },
      },
      {
        stepNumber: 4,
        shortTabLabel: '4. Odległość Cooka',
        title: 'Obserwacja wpływowa (Dᵢ > 0,50): zniekształcenie nachylenia płaszczyzny',
        hudControlBadge: 'Scenariusz 5: Obserwacja wpływowa  →  Karta Diagnostyka (Cook’s D)',
        kpiReadout: 'Obserwacja o dużej dźwigni i reszcie  →  Dᵢ > 0,50',
        visualKind: 'reg-cooks-outlier',
        presetId: 'influential-outlier',
        userAction:
          'Wczytaj scenariusz „5. Obserwacja wpływowa (wysoka odległość Cooka Dᵢ)”, zlokalizuj wyróżniony czerwony punkt w przestrzeni 3D, a następnie użyj w karcie diagnostycznej przycisku „Usuń punkt”, aby porównać nachylenie płaszczyzny i parametry modelu.',
        caseNarrative:
          'Obserwacja łącząca nietypową konfigurację predyktorów (wysoka **dźwignia $h_i$**) z dużym błędem prognozy (duża **reszta $e_i$**) charakteryzuje się wysoką **odległością Cooka ($D_i > 0{,}50$)** i pojedynczo istotnie zmienia nachylenie płaszczyzny regresji MNK.',
        observation:
          'Karta „Diagnostyka założeń” umożliwia ponadto ocenę normalności rozkładu reszt oraz wykrywanie wzorców heteroskedastyczności (kształt lejka) i nieliniowości (kształt litery U).',
      },
      {
        stepNumber: 5,
        shortTabLabel: '5. Tabela APA 7 i sr²',
        title: 'Interpretacja tabeli wyników w standardzie APA 7 oraz udziału unikalnego (sr²)',
        hudControlBadge: 'Panel dolny: Tabela wyników w standardzie APA 7',
        kpiReadout: 'Relatywna siła: |β₁| wobec |β₂|  |  Unikalny przyrost wariancji: sr² = ΔR²',
        visualKind: 'reg-apa-report',
        presetId: 'sleep-stress-exam',
        userAction:
          'Powróć do scenariusza „1. Sen i stres → Wynik egzaminu” i przejdź do sekcji „Tabela wyników regresji w standardzie APA 7” oraz zakładki „Wagi β, sr² i przyrost ΔR²”.',
        caseNarrative:
          'Symulator generuje na bieżąco kompletną tabelę publikacyjną zgodną ze standardem APA 7 wraz z przykładowym opisem wyników. Zwróć uwagę na odmienne role kolumn: współczynniki niestandaryzowane $b$ służą do zapisu równania predykcji $\\hat{Y}$, standaryzowane wagi $\\beta$ pozwalają porównać relatywną siłę predyktorów, a $sr^2$ określa unikalny przyrost wyjaśnionej wariancji ($\\Delta R^2$).',
        observation:
          'Podsumowanie: rzetelne raportowanie regresji wymaga łącznego przedstawienia diagnostyki założeń, dopasowania całego modelu ($F$, $R^2$, skorygowane $R^2$) oraz parametrów indywidualnych predyktorów ($b$, $SE$, $95\\%\\text{ CI}$, $\\beta$, $t$, $p$, $sr^2$).',
      },
    ],
  },
};

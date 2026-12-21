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
    caseTitle: 'Misja: Zagadka dwóch identycznych skrzynek w teście uwagi',
    caseContext:
      'Wyobraź sobie, że badasz sprawność uwagi u N = 300 graczy e-sportowych i porównujesz dwie grupy o identycznej średniej M = 50 pkt i identycznym SD = 14 pkt. Sprawdźmy krok po kroku, jak sam wykres skrzynkowy potrafi ukryć fundamentalną różnicę między grupami!',
    estimatedMinutes: 3,
    steps: [
      {
        stepNumber: 1,
        shortTabLabel: '1. Złudzenie skrzynki',
        title: 'Kiedy dwie różne grupy wyglądają niemal tak samo',
        hudControlBadge: 'Warstwy: tylko Wykres skrzynkowy [WŁ.]',
        kpiReadout: 'Grupa A: M = 50, SD = 14  |  Grupa B: M = 50, SD = 14',
        visualKind: 'box-hidden-bimodal',
        presetId: 'bimodal',
        userAction:
          'Wybierz z górnego paska „Scenariusze dydaktyczne → Rozkład dwumodalny vs jednomodalny”, a w lewym panelu wyłącz tymczasowo oczka przy „Punkty z szumem (Jitter)” oraz „Wykresy wiolinowe”.',
        caseNarrative:
          'Patrząc wyłącznie na klasyczny **wykres skrzynkowy (ang. *box plot*)**, widzisz w obu grupach bardzo zbliżoną medianę ($Me \\approx 50$) oraz podobny rozstęp międzykwartylowy ($IQR$). Na podstawie samej tabeli $M$ i $SD$ oraz samej skrzynki badacz uznałby, że obie grupy mają bliźniaczy rozkład wyników.',
        observation:
          'Wykres skrzynkowy streszcza dane do zaledwie 5 liczb Tukeya ($Min, Q_1, Me, Q_3, Max$) — nie pokazuje jednak, gdzie wewnątrz skrzynki faktycznie skupiają się ludzie!',
        checkpoint: {
          prompt:
            'Zanim odsłonimy kolejne warstwy: czy dwie grupy o niemal identycznej medianie i średniej M = 50 mogą składać się z zupełnie innych podpopulacji?',
          options: [
            'Nie — równa średnia i mediana gwarantują identyczny kształt rozkładu',
            'Tak — w środku skrzynki może nie być prawie nikogo, jeśli grupa dzieli się na dwa bieguny!',
          ],
          correctIndex: 1,
          feedback:
            'Dokładnie tak! Przejdź do Kroku 2, aby włączyć warstwę gęstości (wykres wiolinowy) i zdemaskować ukrytą strukturę.',
        },
      },
      {
        stepNumber: 2,
        shortTabLabel: '2. Odsłonięcie (Wiolina)',
        title: 'Wykres wiolinowy demaskuje dwie podgrupy (dwumodalność)',
        hudControlBadge: 'Warstwy: 2. Wykresy wiolinowe [WŁ.]',
        kpiReadout: 'Grupa A: 1 szczyt (50 pkt)  |  Grupa B: 2 szczyty (37 i 63 pkt)!',
        visualKind: 'box-violin-reveal',
        presetId: 'bimodal',
        userAction:
          'Kliknij ikonę oka przy warstwie „2. Wykresy wiolinowe” w lewym panelu sterowania.',
        caseNarrative:
          'Natychmiast pojawia się jądrowy estymator gęstości! Okazuje się, że **Grupa A** ma klasyczny rozkład normalny skupiony wokół $50$ pkt, natomiast **Grupa B** ma **rozkład dwumodalny**: składa się z osób zupełnie początkujących (szczyt ok. $37$ pkt) oraz weteranów (szczyt ok. $63$ pkt), a w okolicy średniej $50$ pkt jest wyraźne przewężenie!',
        observation:
          'Średnia $M = 50$ w Grupie B opisuje „pustą przestrzeń” między dwiema podgrupami — bez wizualizacji gęstości przeoczylibyśmy obecność ukrytej zmiennej moderującej (np. stażu treningowego).',
      },
      {
        stepNumber: 3,
        shortTabLabel: '3. Surowe punkty (N)',
        title: 'Chmura punktów (Jitter) ujawnia prawdziwą liczebność próby',
        hudControlBadge: 'Scenariusz: Wielkość próby N=100 vs N=500',
        kpiReadout: 'Grupa A: N = 100  |  Grupa B: N = 500 (5× więcej danych)',
        visualKind: 'box-jitter-n',
        presetId: 'sampleSize',
        userAction:
          'Wybierz scenariusz „Wielkość próby: N=100 vs N=500” i włącz warstwę „1. Punkty z szumem losowym (Jitter)”. Przesuń suwak „Szerokość rozproszenia”.',
        caseNarrative:
          'Sam wykres skrzynkowy (i sam wykres wiolinowy) rysuje identycznej szerokości figurę zarówno dla $N = 15$ osób, jak i dla $N = 500$ osób! Dopiero nałożenie punktów z lekkim losowym rozsunięciem poziomym (**punkty z losowym rozproszeniem**, ang. *jitter*) od razu pokazuje różnicę zagęszczenia obserwacji i pojedyncze **wartości odstające** poza wąsami $Q_1 - 1{,}5\\cdot IQR$ oraz $Q_3 + 1{,}5\\cdot IQR$.',
        observation:
          'Połączenie skrzynki + gęstości wiolinowej + chmury punktów (tzw. wykres chmurowo-deszczowy, ang. *raincloud plot*) to współczesny złoty standard w czasopismach psychologicznych.',
      },
      {
        stepNumber: 4,
        shortTabLabel: '4. Różne SD',
        title: 'Ta sama średnia (M = 50), drastycznie różna jednorodność grupy',
        hudControlBadge: 'Scenariusz: Ta sama średnia (50), różne SD (6 vs 22)',
        kpiReadout: 'Grupa A: SD = 6 (CV = 12%)  |  Grupa B: SD = 22 (CV = 44%)',
        visualKind: 'box-variance-compare',
        presetId: 'variance',
        userAction:
          'Wczytaj scenariusz „Ta sama średnia (50), różne SD (6 vs 22)” i spójrz na dolną Tabelę Statystyk Opisowych.',
        caseNarrative:
          'Wyobraź sobie dwa warsztaty dydaktyczne dające identyczną średnią końcową $M = 50$ pkt. W Grupie A ($SD = 6$) niemal wszyscy studenci opanowali materiał na wyrównanym poziomie ($38\\text{–}62$ pkt). W Grupie B ($SD = 22$) część osób osiąga wyniki wybitne ($> 85$ pkt), a część bardzo niskie ($< 15$ pkt).',
        observation:
          'Dlatego w standardzie APA 7 nigdy nie wolno podać samej średniej $M$ bez towarzyszącego jej odchylenia standardowego $SD$!',
      },
      {
        stepNumber: 5,
        shortTabLabel: '5. Skośność: M vs Me',
        title: 'Skośny czas reakcji: kiedy średnia rozjeżdża się z medianą',
        hudControlBadge: 'Scenariusz: Rozkład skośny vs symetryczny + Znacznik średniej',
        kpiReadout: 'Symetryczny: M ≈ Me  |  Prawoskośny: Me < M (ogon ciągnie M w górę)',
        visualKind: 'box-skew-mean-median',
        presetId: 'skewed',
        userAction:
          'Wybierz scenariusz „Rozkład skośny vs symetryczny” i upewnij się, że włączony jest znacznik średniej na tle kreski mediany.',
        caseNarrative:
          'W prawoskośnej Grupie B (typowej dla czasów reakcji czy dochodów) kilka bardzo wysokich wyników w górnym ogonie „ciągnie” średnią arytmetyczną wyraźnie powyżej kreski mediany ($Me < M$). Mediana i $IQR$ pozostają odporne na skrajne pomiary.',
        observation:
          'Misja ukończona! Wiesz już, kiedy raportować parę $(M, SD)$, kiedy odporną parę $(Me, IQR)$, i dlaczego przed każdym testem statystycznym oglądamy surowe dane.',
      },
    ],
  },

  'lab-3': {
    id: 'lab-3',
    labNumber: 3,
    labBadge: 'Laboratorium 3',
    labTitle: 'Rozkłady zmiennych i wykres kwantylowy (Q–Q)',
    caseTitle: 'Misja: Od diagnozy inteligencji WAIS (IQ = 129) do detektywa wykresów Q–Q',
    caseContext:
      'Prześledzimy na konkretnym przypadku diagnostycznym Jana (wynik IQ = 129 w teście Wechslera o μ = 100 i σ = 15), jak działa reguła trzech sigm, standaryzacja z oraz jak jednym rzutem oka rozpoznać skośność i kurtozę na wykresie Q–Q.',
    estimatedMinutes: 4,
    steps: [
      {
        stepNumber: 1,
        shortTabLabel: '1. Skala IQ i 3σ',
        title: 'Rozkład normalny ilorazu inteligencji WAIS (μ = 100, σ = 15)',
        hudControlBadge: 'Scenariusz: Iloraz Inteligencji WAIS + Przedziały σ',
        kpiReadout: 'μ ± 1σ (85–115): 68,3%  |  μ ± 2σ (70–130): 95,4%',
        visualKind: 'dist-iq-sigma',
        presetId: 'iq-scale',
        userAction:
          'Wczytaj scenariusz „Iloraz Inteligencji WAIS (μ = 100, σ = 15)” i włącz przełącznik „Przedziały odchyleń (reguła 3σ)”.',
        caseNarrative:
          'W symetrycznym rozkładzie normalnym średnia, mediana i dominanta spotykają się idealnie w punkcie $100$. Pasma odchyleń standardowych pokazują od razu normę psychometryczną: około **$68\\%$** badanych osiąga wynik między $85$ a $115$ pkt ($\\mu \\pm 1\\sigma$), a ponad **$95\\%$** mieści się w granicach $70\\text{–}130$ pkt ($\\mu \\pm 2\\sigma$).',
        observation:
          'Zmiana samej średniej $\\mu$ przesuwa dzwon w lewo/prawo bez zmiany jego kształtu, natomiast zwiększenie $\\sigma$ spłaszcza i poszerza krzywą.',
      },
      {
        stepNumber: 2,
        shortTabLabel: '2. Kalkulator z-score',
        title: 'Przypadek Jana (X = 129 pkt): ile to odchyleń i jaki centyl?',
        hudControlBadge: 'Kalkulator Z-score [WŁ.] → Wartość X = 129, P(X > x)',
        kpiReadout: 'z = (129 − 100) / 15 = +1,93  |  P(X > 129) = 2,66% (97. centyl)',
        visualKind: 'dist-zscore-129',
        presetId: 'iq-scale',
        userAction:
          'W lewym panelu włącz „Kalkulator standaryzacji Z”, ustaw punkt odcięcia X = 129 oraz tryb pola „Powyżej X (prawy ogon)”.',
        caseNarrative:
          'Surowa liczba $129$ pkt zamienia się po standaryzacji w wynik $z = +1{,}93$ — Jan uplasował się niemal dwa pełne odchylenia standardowe powyżej średniej populacyjnej! Zacieniowany prawy ogon krzywej pokazuje, że tylko około **$2{,}7\\%$** populacji uzyskuje wynik wyższy od Jana.',
        observation:
          'Standaryzacja $z = (X - \\mu)/\\sigma$ pozwala porównać wyniki tej samej osoby z dwóch zupełnie różnych testów (np. skali IQ oraz czasu reakcji)!',
      },
      {
        stepNumber: 3,
        shortTabLabel: '3. Skośność dodatnia',
        title: 'Asymetria prawostronna: jak rozchodzą się Mo, Me oraz M',
        hudControlBadge: 'Scenariusz: Asymetria prawostronna (γ₁ = +1,20)',
        kpiReadout: 'Układ miar: Dominanta (Mo) < Mediana (Me) < Średnia (M)',
        visualKind: 'dist-pos-skew',
        presetId: 'positive-skew',
        userAction:
          'Wybierz scenariusz „Asymetria prawostronna (dodatnia): Mo < Mdn < M” i obserwuj trzy pionowe znaczniki na wykresie.',
        caseNarrative:
          'Gdy suwak **skośności** przesuwa się na wartości dodatnie ($\\gamma_1 > 0$, jak w badaniach czasu reakcji lub stężenia kortyzolu), szczyt rozkładu (**dominanta $Mo$**) zostaje po lewej stronie, **średnia $M$** wędruje najdalej w prawo w stronę długiego ogona, a **mediana $Me$** zawsze zajmuje pozycję pośrednią!',
        observation:
          'Dla skośności ujemnej ($\\gamma_1 < 0$, np. bardzo łatwy test z efektem sufitowym) kolejność odwraca się lustrzanie: $M < Me < Mo$.',
        checkpoint: {
          prompt:
            'W bardzo łatwym kolokwium większość studentów zdobyła 38–40 pkt na 40 możliwych, a tylko kilka osób po 10 pkt. Jaki to rozkład?',
          options: [
            'Prawoskośny (dodatni), w którym M > Me',
            'Lewoskośny (ujemny, z efektem sufitowym), w którym nieliczne niskie wyniki ciągną średnią w dół (M < Me)',
          ],
          correctIndex: 1,
          feedback:
            'Brawo! Nazwa skośności pochodzi zawsze od strony, w którą ciągnie się długi ogon — ogon po lewej stronie oznacza rozkład lewoskośny (ujemny) i relację M < Me < Mo.',
        },
      },
      {
        stepNumber: 4,
        shortTabLabel: '4. Kurtoza i ogony',
        title: 'Rozkład leptokurtyczny (γ₂ > 0): ta sama wariancja, grubsze ogony!',
        hudControlBadge: 'Scenariusz: Rozkład leptokurtyczny (γ₂ = +2,20)',
        kpiReadout: 'SD = 10 (bez zmian!)  |  Więcej obserwacji skrajnych w ogonach',
        visualKind: 'dist-kurtosis-tails',
        presetId: 'leptokurtic',
        userAction:
          'Wczytaj scenariusz „Rozkład leptokurtyczny (γ₂ > 0)” i porównaj jego smukły szczyt oraz krańce z rozkładem platykurtycznym.',
        caseNarrative:
          '**Kurtoza nadwyżkowa ($\\gamma_2$)** nie mierzy wariancji, lecz koncentrację wokół środka i **ciężkość (grubość) ogonów**. Przy dodatniej kurtozie ($\\gamma_2 > 0$) większość badanych skupia się ciasno przy średniej, ale jednocześnie znacznie częściej niż w rozkładzie Gaussa trafiają się ekstremalne wartości odstające!',
        observation:
          'Dwa rozkłady mogą mieć dokładnie to samo $M = 50$ i $SD = 10$, a diametralnie różną skłonność do generowania obserwacji skrajnych.',
      },
      {
        stepNumber: 5,
        shortTabLabel: '5. Detektyw Q–Q',
        title: 'Jak rozpoznać normalność, łuk „U” i literę „S” na wykresie Q–Q',
        hudControlBadge: 'Dolny panel: Wykres kwantylowy Q–Q',
        kpiReadout: 'Normalny → prosta y=x  |  Skośność → łuk U  |  Kurtoza → kształt S',
        visualKind: 'dist-qq-detective',
        presetId: 'positive-skew',
        userAction:
          'Przewiń wzrok do dolnego panelu „Wykres kwantylowy (Q–Q)” i przełącz kolejno: Rozkład normalny → Asymetria prawostronna → Rozkład leptokurtyczny.',
        caseNarrative:
          'W pakietach **jamovi** i **R** wykres Q–Q jest podstawowym narzędziem diagnostyki normalności reszt:\n- Gdy punkty leżą wzdłuż przekątnej — rozkład jest **normalny**.\n- Gdy punkty wyginają się w **łuk (kształt banana / litery U)** — rozkład jest **skośny**.\n- Gdy lewy i prawy kraniec odginają się w przeciwne strony (**kształt litery S**) — rozkład ma podwyższoną lub obniżoną **kurtozę**!',
        observation:
          'Misja ukończona! Potrafisz już odczytać wykres Q–Q lepiej niż suchy wynik testu Shapira-Wilka.',
      },
    ],
  },

  'lab-2': {
    id: 'lab-2',
    labNumber: 2,
    labBadge: 'Laboratorium 2',
    labTitle: 'Centralne twierdzenie graniczne (CTG)',
    caseTitle: 'Misja: Jak ze skośnych i dwumodalnych populacji rodzi się krzywa Gaussa',
    caseContext:
      'Czas reakcji pojedynczych ludzi w zadaniu poznawczym jest silnie prawoskośny (μ = 50, σ = 10). Prześledźmy krok po kroku, dlaczego mimo to średnie z prób losowych układają się w symetryczny rozkład normalny i jak kurczy się błąd standardowy SE!',
    estimatedMinutes: 3,
    steps: [
      {
        stepNumber: 1,
        shortTabLabel: '1. Pojedyncza próba',
        title: 'Zrzut pierwszej próby: od pojedynczych osób do jednej średniej',
        hudControlBadge: 'Przycisk: Losuj 1 próbę (lub klawisz Spacja)',
        kpiReadout: 'Populacja (góra): σ = 10  →  1 kulka średniej x̄ ląduje na dole',
        visualKind: 'clt-skewed-pop',
        presetId: 'normal-n10',
        userAction:
          'Kliknij przycisk „Losuj 1 próbę” (lub naciśnij Spację na klawiaturze) i obejrzyj animację uśredniania punktów.',
        caseNarrative:
          'Na górnym wykresie losowanych jest $n = 10$ pojedynczych osób badanych (niebieskie punkty). Zauważ, jak punkty te zbiegają się do swojej **średniej z próby ($\\bar{x}$)**, która spada na dolną oś! Dolny wykres nie przedstawia już pojedynczych ludzi — każda pomarańczowa cegiełka na dole to **całe jedno niezależne badanie**!',
        observation:
          'Rozkład pojedynczych osób (góra, szerokość $\\sigma$) i **rozkład średnich z prób** (dół, szerokość $SE$) to dwa zupełnie różne byty statystyczne!',
      },
      {
        stepNumber: 2,
        shortTabLabel: '2. Małe n = 2',
        title: 'Bardzo mała próba (n = 2): duży błąd losowania próby',
        hudControlBadge: 'Scenariusz 1: n = 2  →  Kliknij „+100 prób”',
        kpiReadout: 'n = 2  →  Błąd standardowy SE = 10 / √2 = 7,07',
        visualKind: 'clt-small-n2',
        presetId: 'normal-n2',
        userAction:
          'Wybierz scenariusz „1. Bardzo mała próba: n = 2”, a następnie kliknij przycisk szybkiego losowania „+100 prób” (lub „+1000”).',
        caseNarrative:
          'Gdy w każdym badaniu mierzymy tylko $n = 2$ osoby, średnia ze wszystkich prób nadal celuje bezbłędnie w $\\mu = 50$ (średnia jest **estymatorem nieobciążonym**), ale pojedyncze średnie rozrzucane są szeroko od ok. $35$ do $65$, ponieważ błąd standardowy wynosi aż $SE = 7{,}07$!',
        observation:
          'Pojedyncze badanie na garstce osób może przez czysty przypadek dać wynik bardzo odległy od prawdy populacyjnej.',
      },
      {
        stepNumber: 3,
        shortTabLabel: '3. Skok do n = 30',
        title: 'Zwiększamy próbę do n = 30: pierwiastkowe zwężenie błędu SE',
        hudControlBadge: 'Scenariusz 3: n = 30  →  Kliknij „+1000 prób”',
        kpiReadout: 'n = 30  →  SE = 10 / √30 = 1,83 (prawie 4× węższy dzwon!)',
        visualKind: 'clt-rule-n30',
        presetId: 'normal-n30',
        userAction:
          'Wybierz scenariusz „3. Konwencja metodologiczna: n = 30” i kliknij „+1000 prób”. Spójrz na szerokość dolnego histogramu względem górnej populacji!',
        caseNarrative:
          'Górna populacja nadal ma odchylenie $\\sigma = 10$ (ludzie w populacji nie stali się do siebie bardziej podobni!), ale dolny rozkład średnich zwęził się dramatycznie do błędu standardowego **$SE = 1{,}83$**! Niemal wszystkie średnie lądują teraz ciasno między $46{,}5$ a $53{,}5$.',
        observation:
          'Aby zmniejszyć $SE$ jeszcze dwukrotnie (z $1{,}83$ do ok. $0{,}91$), musielibyśmy zwiększyć próbę czterokrotnie — do $n = 120$!',
        checkpoint: {
          prompt:
            'Co stanie się z odchyleniem standardowym pojedynczej próby (SD) oraz błędem standardowym średniej (SE), gdy zwiększymy próbę z n = 25 do n = 100?',
          options: [
            'Zarówno SD, jak i SE zmaleją dwukrotnie',
            'SD w próbie pozostanie bliskie σ populacji (~10), natomiast SE zmaleje dwukrotnie (z 2,0 do 1,0)',
          ],
          correctIndex: 1,
          feedback:
            'Znakomicie! SD mierzy zróżnicowanie ludzi (nie kurczy się ze wzrostem n), natomiast SE = σ/√n mierzy precyzję średniej i maleje dwukrotnie przy czterokrotnym wzroście n.',
        },
      },
      {
        stepNumber: 4,
        shortTabLabel: '4. Skośna populacja',
        title: 'Sedno CTG: silnie skośna populacja → symetryczny dzwon średnich!',
        hudControlBadge: 'Scenariusz 5: Populacja skośna (n = 30)  →  „+1000 prób”',
        kpiReadout: 'Populacja: silnie prawoskośna  |  Rozkład średnich: Normalny N(50; 1,83)!',
        visualKind: 'clt-medium-n10',
        presetId: 'skewed-n30',
        userAction:
          'Wczytaj scenariusz „5. Populacja skośna (asymetryczna) -> normalny rozkład średnich” i wylosuj „+1000 prób”.',
        caseNarrative:
          'Spójrz na górny wykres: rozkład badanej cechy w populacji jest mocno przekrzywiony w lewo z długim prawym ogonem. A teraz spójrz na dół: średnie z 30-osobowych prób idealnie wypełniają gładką, symetryczną krzywą Gaussa! Dzieje się tak, bo skrajne wartości wewnątrz 30-osobowej próby uśredniają się z typowymi obserwacjami.',
        observation:
          'Właśnie dzięki CTG testy parametryczne (jak test $t$) działają poprawnie w umiarkowanych i dużych próbach nawet wtedy, gdy badana zmienna jest umiarkowanie skośna!',
      },
      {
        stepNumber: 5,
        shortTabLabel: '5. Dwumodalna magia',
        title: 'Finałowy eksperyment: dwa szczyty na górze, jeden szczyt pośrodku na dole!',
        hudControlBadge: 'Scenariusz 7: Populacja dwumodalna (n = 30)  →  „+1000 prób”',
        kpiReadout: 'Góra: pusto przy 50  |  Dół: szczyt średnich dokładnie w μ = 50!',
        visualKind: 'clt-bimodal-magic',
        presetId: 'bimodal-n30',
        userAction:
          'Wybierz scenariusz „7. Populacja dwumodalna (bimodalna) -> jeden dzwon średnich” i kliknij „+1000 prób”.',
        caseNarrative:
          'To najbardziej zaskakująca demonstracja w całej statystyce: w populacji na górze niemal nikt nie ma wyniku $50$ (są dwie oddzielne grupy po bokach). Mimo to średnie z 30-osobowych prób tworzą **jeden smukły dzwon dokładnie wokół $50$**!',
        observation:
          'Misja ukończona! Rozumiesz już matematyczny fundament wnioskowania z próby o populacji.',
      },
    ],
  },

  'lab-4': {
    id: 'lab-4',
    labNumber: 4,
    labBadge: 'Laboratorium 4',
    labTitle: 'Przedziały ufności i taniec wartości p',
    caseTitle: 'Misja: 20 zespołów bada tę samą populację (μ = 50) — taniec przedziałów ufności',
    caseContext:
      'Wiemy jako „wszechwiedzący symulator”, że prawdziwa średnia w populacji wynosi dokładnie μ = 50 (σ = 10). Zobaczmy, co się dzieje, gdy kolejni badacze pobierają niezależne próby losowe i wyznaczają 95% przedziały ufności.',
    estimatedMinutes: 3,
    steps: [
      {
        stepNumber: 1,
        shortTabLabel: '1. Jeden przedział',
        title: 'Pojedyncze badanie: średnia z próby i wąsy 95% przedziału ufności',
        hudControlBadge: 'Scenariusz 1 (95% CI, n = 10) → Kliknij „Losuj 1 próbę”',
        kpiReadout: 'Prawdziwe μ = 50  |  Twój przedział: x̄ ± t · SE',
        visualKind: 'ci-single-draw',
        presetId: 'ci-95-n10',
        userAction:
          'Kliknij „Losuj 1 próbę” (lub Spację) i sprawdź na dolnym wykresie wodospadowym, czy poziomy odcinek Twojego przedziału przeciął pionową przerywaną linię μ = 50.',
        caseNarrative:
          'Punktowa średnia z Twojej próby ($\\bar{x}$) prawie nigdy nie trafia idealnie w $50{,}00$. Dodając z obu stron margines błędu $t_{\\alpha/2,\\, df}\\cdot SE$, rozpinamy „sieć” — **przedział ufności**. Jeśli przecina on linię $\\mu = 50$, zabarwia się na zielono/granatowo (sukces procedury!).',
        observation:
          'Zauważ, że stała linia $\\mu = 50$ stoi nieruchomo — w kolejnych badaniach skaczą wyłącznie granice przedziałów obliczanych z losowych prób!',
      },
      {
        stepNumber: 2,
        shortTabLabel: '2. Czerwony alarm (5%)',
        title: 'Wodospad prób: dlaczego ok. 1 na 20 przedziałów świeci na czerwono?',
        hudControlBadge: 'Przycisk: Autolosowanie [Play ▶] (wylosuj ok. 40–60 prób)',
        kpiReadout: 'Pokrycie empiryczne → dąży do 95%  |  Czerwone (chybienia) → ~5%',
        visualKind: 'ci-waterfall-95',
        presetId: 'ci-95-n10',
        userAction:
          'Włącz przycisk ciągłego losowania „Start (Play ▶)” na kilkanaście sekund i obserwuj licznik pokrycia oraz pojawiające się co pewien czas czerwone przedziały!',
        caseNarrative:
          'Średnio **1 na 20 przedziałów ($5\\%$)** wylosowuje pechową próbę skupioną daleko w ogonie i w całości mija prawdziwe $\\mu = 50$, barwiąc się na **czerwono**! Dla tego pechowego badacza test $H_0\\colon \\mu = 50$ daje $p < 0{,}05$ — popełnia on **błąd I rodzaju (fałszywy alarm)** wyłącznie przez zmienność próbkowania!',
        observation:
          'Właśnie to oznacza „95% poziom ufności”: w długiej serii niezależnych badań procedura ta daje przedziały trafiające w $\\mu$ w $95\\%$ przypadków.',
        checkpoint: {
          prompt:
            'Badacz obliczył w swoim badaniu 95% CI równy [47,2; 53,8]. Która interpretacja jest poprawna w statystyce częstościowej?',
          options: [
            'Stały parametr μ skacze losowo i przez 95% czasu przebywa między 47,2 a 53,8',
            'Przedział wyznaczono procedurą, która w 95% powtórzeń pokrywa stałe μ; przedział ten przedstawia zakres wartości parametru zgodnych z danymi',
          ],
          correctIndex: 1,
          feedback:
            'Dokładnie! Parametr μ w populacji jest stałą liczbą — losowa jest próba, a więc losowe są końce konstruowanego przedziału.',
        },
      },
      {
        stepNumber: 3,
        shortTabLabel: '3. Większe n = 50',
        title: 'Wzrost próby z n = 10 do n = 50: węższe przedziały, to samo 95% pokrycia!',
        hudControlBadge: 'Scenariusz 5: Duża próba 95% CI przy n = 50',
        kpiReadout: 'SE spada z 3,16 do 1,41  |  Pokrycie nadal wynosi 95%!',
        visualKind: 'ci-narrow-n50',
        presetId: 'ci-95-n50',
        userAction:
          'Wczytaj scenariusz „5. Duża próba: 95% CI przy n = 50” i wylosuj kilkadziesiąt prób.',
        caseNarrative:
          'Przedziały stały się ponad dwukrotnie **węższe** (znacznie wyższa precyzja oszacowania!), ale odsetek czerwonych przedziałów wciąż oscyluje wokół **$5\\%$**! Dlaczego? Ponieważ węższe przedziały idą w parze z mniejszym rozrzutem samych średnich $\\bar{x}$ wokół $\\mu$.',
        observation:
          'Większa próba daje nam o wiele precyzyjniejszą odpowiedź (węższy przedział ufności) przy tym samym poziomie bezpieczeństwa $95\\%$.',
      },
      {
        stepNumber: 4,
        shortTabLabel: '4. Kompromis 80% vs 99%',
        title: 'Suwak poziomu ufności: cena za 99% pewności',
        hudControlBadge: 'Suwak Poziom ufności: przełącz 80% ↔ 99% na tych samych próbach!',
        kpiReadout: '80% CI: wąskie (20% czerwonych!)  |  99% CI: szerokie (tylko 1% czerwonych)',
        visualKind: 'ci-tradeoff-80-99',
        presetId: 'ci-99-n10',
        userAction:
          'Przesuwaj suwak „Poziom ufności (1 − α)” między 80%, 95% i 99% — zobacz, jak już wylosowane przedziały natychmiast rozszerzają się i zmieniają kolor z czerwonego na zielony!',
        caseNarrative:
          'Przy **stałej liczebności próby $n$** zachodzi nieuchronny kompromis: chcąc rzadziej się mylić ($99\\%$ ufności, tylko $1\\%$ chybień), musisz zaakceptować szerszy, mniej precyzyjny przedział. Jedynym sposobem, by mieć **jednocześnie** wysoką ufność i wąski przedział, jest zwiększenie liczebności próby $n$!',
        observation:
          'Standard $95\\%$ stanowi przyjęty w nauce kompromis między precyzją (szerokością przedziału) a ryzykiem chybienia ($5\\%$).',
      },
      {
        stepNumber: 5,
        shortTabLabel: '5. Taniec wartości p',
        title: 'Dlaczego wartość p skacze od 0,01 do 0,94 między identycznymi badaniami?',
        hudControlBadge: 'Dolna karta: Podsumowanie i rozkład wartości p',
        kpiReadout: 'Czerwony 95% CI (brak 50 w przedziale)  ⇔  p < 0,05!',
        visualKind: 'ci-pvalue-dance',
        presetId: 'ci-95-n10',
        userAction:
          'Spójrz w dolnym panelu podsumowania na wartość p kolejnych losowanych prób (kiedy H₀: μ = 50 jest prawdziwa).',
        caseNarrative:
          'W kolejnych próbach z tej samej populacji wartość $p$ tańczy chaotycznie po całym przedziale od $0{,}00$ do $1{,}00$! Zauważ przy tym żelazną równoważność matematyczną: **95% przedział ufności nie zawiera wartości $\\mu_0 = 50$ dokładnie wtedy i tylko wtedy, gdy $p < 0{,}05$**.',
        observation:
          'Misja ukończona! Widzisz już, dlaczego raportowanie samego „p < 0,05” bez przedziału ufności ukrywa rzeczywistą niepewność badania.',
      },
    ],
  },

  'lab-5': {
    id: 'lab-5',
    labNumber: 5,
    labBadge: 'Laboratorium 5',
    labTitle: 'Porównanie dwóch średnich i moc statystyczna',
    caseTitle: 'Misja: Projektujemy eksperyment terapeutyczny — walka z błędem I i II rodzaju',
    caseContext:
      'Testujemy nową terapię poznawczo-behawioralną lęku egzaminacyjnego, której rzeczywista skuteczność w populacji wynosi d = 0,50 (efekt umiarkowany). Zobaczmy na żywo grę między H₀, H₁, poziomem α, błędem β i mocą testu!',
    estimatedMinutes: 4,
    steps: [
      {
        stepNumber: 1,
        shortTabLabel: '1. Dwa dzwony (H₀ i H₁)',
        title: 'Punkt wyjścia: d = 0,50 i typowa studencka próba n = 30 na grupę',
        hudControlBadge: 'Scenariusz: Średni efekt (d = 0,50), n = 30 na grupę',
        kpiReadout: 'α = 5,0%  |  Błąd II rodzaju β ≈ 52%  |  Moc (1 − β) ≈ 48%!',
        visualKind: 'ttest-signal-noise',
        presetId: 'standard-power',
        userAction:
          'Wczytaj pierwszy scenariusz „Średni efekt (d = 0,50), n = 30 na grupę” i przyjrzyj się dwóm nakładającym się krzywym oraz Macierzy Decyzji poniżej.',
        caseNarrative:
          'Szara krzywa po lewej to świat **hipotezy zerowej ($H_0$, brak efektu)**; kolorowa krzywa po prawej to świat **hipotezy alternatywnej ($H_1$, nasz prawdziwy efekt $d = 0{,}50$)**. Pionowe linie progów krytycznych $t_{\\text{kryt}}$ odcinają $5\\%$ w ogonach $H_0$. Ale spójrz na moc: przy $n = 30$ osób na grupę moc wynosi zaledwie **$48\\%$** — rzut monetą ma większą szansę sukcesu niż Twoje badanie!',
        observation:
          'Ponad połowa ($\\beta \\approx 52\\%$) rzetelnie przeprowadzonych eksperymentów przy $n = 30$ zakończy się wynikiem $p \\ge 0{,}05$ i fałszywym wnioskiem, że terapia nie działa!',
      },
      {
        stepNumber: 2,
        shortTabLabel: '2. Gdy H₀ jest prawdą',
        title: 'Co jeśli terapia w ogóle nie działa (d = 0,00)? Ryzyko fałszywego alarmu',
        hudControlBadge: 'Scenariusz: Hipoteza zerowa jest prawdziwa (d = 0,00)',
        kpiReadout: 'd = 0,00  →  Obie krzywe pokrywają się  |  Szansa p < 0,05 wynosi dokładnie α = 5%',
        visualKind: 'ttest-alpha-trap',
        presetId: 'null-effect',
        userAction:
          'Wybierz scenariusz „Hipoteza zerowa jest prawdziwa (d = 0,00)” i kliknij kilkanaście razy przycisk „Wylosuj nową próbę empiryczną”.',
        caseNarrative:
          'Gdy $d = 0$, krzywa $H_1$ pokrywa się idealnie z $H_0$. Mimo całkowitego braku działania terapii, średnio raz na 20 kliknięć wylosowana próba przekracza próg krytyczny $|t| > t_{\\text{kryt}}$, dając $p < 0{,}05$ (**błąd I rodzaju — $\\alpha$**)!',
        observation:
          'Gdyby 20 grup studenckich badało niedziałający amulet, średnio jedna grupa uzyskałaby „istotny statystycznie efekt” ($p < 0{,}05$) przez czysty przypadek.',
      },
      {
        stepNumber: 3,
        shortTabLabel: '3. Zaostrzenie α = 0,01',
        title: 'Pułapka surowego progu α = 0,01: chronimy przed α, ale tracimy moc!',
        hudControlBadge: 'Scenariusz: Rygorystyczne α = 0,01 (przy d = 0,50, n = 40)',
        kpiReadout: 'α spada do 1%  →  Próg krytyczny ucieka w prawo  →  β rośnie!',
        visualKind: 'ttest-strict-alpha',
        presetId: 'strict-alpha',
        userAction:
          'Wybierz scenariusz „Rygorystyczne α = 0,01” (lub przełącz przycisk poziomu α z 0,05 na 0,01 w lewym panelu).',
        caseNarrative:
          'Przesunięcie poziomu istotności z $\\alpha = 0{,}05$ na rygorystyczne $\\alpha = 0{,}01$ odsuwa linie wartości krytycznych daleko w ogony. Chronisz się świetnie przed fałszywym alarmem, ale zobacz, jak ogromna część rozkładu $H_1$ została po lewej stronie progu — **błąd II rodzaju ($\\beta$) gwałtownie wzrósł**!',
        observation:
          'Przy stałej liczebności próby $\\alpha$ i $\\beta$ działają jak huśtawka: zmniejszając jedno ryzyko, automatycznie powiększasz drugie.',
        checkpoint: {
          prompt:
            'Który zabieg pozwala JEDNOCZEŚNIE utrzymać niskie ryzyko błędu I rodzaju (α = 0,05) ORAZ obniżyć błąd II rodzaju (β ≤ 0,10)?',
          options: [
            'Zwiększenie liczebności próby n w obu grupach (co zwęża rozkłady i rozsuwa sygnał od szumu)',
            'Ukrycie wartości odstających po obejrzeniu wyników',
          ],
          correctIndex: 0,
          feedback:
            'Tak jest! Zwiększenie liczebności próby N to jedyna uczciwa dźwignia zwiększająca precyzję i rozdzielająca rozkład H₀ od H₁.',
        },
      },
      {
        stepNumber: 4,
        shortTabLabel: '4. Moc > 90% (n = 86)',
        title: 'Wzorcowo zaplanowany eksperyment: n = 86 na grupę daje ponad 90% mocy!',
        hudControlBadge: 'Scenariusz: Wysoka moc statystyczna (n = 86 na grupę)',
        kpiReadout: 'd = 0,50, n = 86 (N = 172)  →  Moc (1 − β) = 90,3%!',
        visualKind: 'ttest-power-n86',
        presetId: 'high-power',
        userAction:
          'Wczytaj scenariusz „Wysoka moc statystyczna (1 − β > 90%): n = 86 na grupę”, a następnie przełącz na górze wykresu oś między „Skala statystyki t” a „Skala wielkości efektu d”!',
        caseNarrative:
          'Zobacz na dwóch widokach osi, co naprawdę się wydarzyło: na **skali $d$** oba dzwony (wokół $0$ i wokół $0{,}50$) stały się niezwykle smukłe, dzięki czemu przestały na siebie nachodzić! Z kolei na **skali statystyki $t$** cały rozkład $H_1$ przesunął się daleko w prawo za wartość krytyczną $t_{\\text{kryt}} = 1{,}97$.',
        observation:
          'Teraz masz ponad $90\\%$ pewności, że Twój eksperyment wykryje skuteczność terapii, jeśli naprawdę wynosi ona $d = 0{,}50$!',
      },
      {
        stepNumber: 5,
        shortTabLabel: '5. Test jednostronny',
        title: 'Hipoteza kierunkowa (test jednostronny): kiedy i dlaczego podnosi moc?',
        hudControlBadge: 'Scenariusz: Hipoteza kierunkowa (test jednostronny)',
        kpiReadout: 'Całe α = 5% w prawym ogonie  →  Niższe t_kryt (1,67 zamiast 2,00)',
        visualKind: 'ttest-one-sided',
        presetId: 'one-sided-advantage',
        userAction:
          'Wybierz scenariusz „Hipoteza kierunkowa (test jednostronny)” i przełącz w lewym panelu kierunkowość z powrotem na „Dwustronny”, porównując moc!',
        caseNarrative:
          'Skupienie całego budżetu błędu $\\alpha = 0{,}05$ w jednym (przewidywanym teoretycznie) ogonie obniża próg krytyczny z ok. $2{,}00$ do $1{,}67$, podnosząc moc testu o kilkanaście punktów procentowych — **pod warunkiem**, że decyzję tę podjęto i zapisano w prerejestracji *przed* zebraniem danych!',
        observation:
          'Misja ukończona! Rozwiń na dole symulatora kartę „Procedura obliczeniowa krok po kroku”, aby zobaczyć pełne podstawienie do wzorów dla wylosowanej próby.',
      },
    ],
  },

  'lab-5-power': {
    id: 'lab-5-power',
    labNumber: 5,
    labBadge: 'Laboratorium 5 (Analiza mocy)',
    labTitle: 'Planowanie wielkości próby i pułapka niskiej mocy',
    caseTitle: 'Misja specjalna: Dlaczego badania na małych próbach rodzą kryzys replikacyjny?',
    caseContext:
      'W psychologii wiele subtelnych efektów ma wielkość rzędu d = 0,30. Sprawdźmy w symulatorze, co dzieje się, gdy badacz rekrutuje tylko po n = 14 osób na grupę — i dlaczego nawet „istotny” wynik z takiego badania jest pułapką!',
    estimatedMinutes: 3,
    steps: [
      {
        stepNumber: 1,
        shortTabLabel: '1. Pułapka n = 14',
        title: 'Badanie o niewystarczającej mocy (n = 14 przy d = 0,30)',
        hudControlBadge: 'Scenariusz: Niewystarczająca moc (n = 14, d = 0,30)',
        kpiReadout: 'Moc (1 − β) ≈ 12%!  |  Ryzyko przeoczenia efektu β ≈ 88%!',
        visualKind: 'power-underpowered-n14',
        presetId: 'underpowered',
        userAction:
          'W Laboratorium 5 wybierz scenariusz „Niewystarczająca moc: mała próba (n = 14) przy małym efekcie (d = 0,30)”.',
        caseNarrative:
          'Przy $n = 14$ osób na grupę ($N = 28$ łącznie) rozkłady $H_0$ i $H_1$ niemal całkowicie się pokrywają! Szansa wykrycia prawdziwego efektu wynosi zaledwie ok. **$12\\%$** — niemal 9 na 10 badaczy marnuje czas osób badanych, skazując eksperyment z góry na wynik nieistotny.',
        observation:
          'Prowadzenie badań o tak niskiej mocy jest błędem nie tylko statystycznym, ale i etycznym.',
      },
      {
        stepNumber: 2,
        shortTabLabel: '2. Klątwa zwycięzcy',
        title: 'Przekleństwo zwycięzcy (inflacja efektu): jakie próby przekraczają p < 0,05?',
        hudControlBadge: 'Widok osi: Skala wielkości efektu d + klikaj „Wylosuj nową próbę”',
        kpiReadout: 'Prawdziwe δ = 0,30  |  Aby uzyskać p < 0,05 przy n=14, próba musi mieć d_obs > 0,78!',
        visualKind: 'power-winner-curse',
        presetId: 'underpowered',
        userAction:
          'Przełącz widok osi wykresu na „Skala wielkości efektu d” i spójrz, gdzie leży pionowa linia progu krytycznego dla n = 14!',
        caseNarrative:
          'Spójrz na oś poziomą na skali $d$: przy $n = 14$ próg istotności $p < 0{,}05$ leży dopiero powyżej **$d_{\\text{obs}} \\approx 0{,}78$**! Oznacza to, że jedyne badania na małej próbie, które uzyskają $p < 0{,}05$ i trafią do druku (przez efekt szuflady), **muszą przeszacować prawdziwy efekt ($0{,}30$) ponad dwuipółkrotnie**!',
        observation:
          'To właśnie dlatego w projekcie *Open Science Collaboration* (2015) wielkości efektów w dużych replikacjach były średnio o połowę mniejsze niż w oryginalnych publikacjach!',
      },
      {
        stepNumber: 3,
        shortTabLabel: '3. Szukamy mocy 80%',
        title: 'Analiza mocy a priori suwakiem: ile osób naprawdę potrzebujemy dla d = 0,30?',
        hudControlBadge: 'Suwak Liczebność grupy (n): przesuwaj w prawo aż Moc ≥ 80%',
        kpiReadout: 'Dla d = 0,30 i mocy 80% potrzeba aż n = 176 osób na grupę (N = 352)!',
        visualKind: 'power-sesoi-target',
        presetId: 'underpowered',
        userAction:
          'Zostaw d = 0,30 i przesuwaj suwak „Liczebność pojedynczej grupy (n)” w prawo, obserwując pasek Mocy (1 − β), aż przekroczy 80%.',
        caseNarrative:
          'Dopiero w okolicach **$n = 176$ osób na grupę** ($N = 352$ uczestników!) dwustronny test $t$ osiąga standardowe $80\\%$ mocy dla efektu $d = 0{,}30$. Jeśli dysponujesz budżetem tylko na $n = 50$ osób na grupę, analiza czułości pokaże Ci uczciwie, że możesz wiarygodnie wykrywać wyłącznie efekty $d \\ge 0{,}57$.',
        observation:
          'Analizę mocy wykonujemy zawsze PRZED badaniem (a priori), a nie po zebraniu danych!',
      },
      {
        stepNumber: 4,
        shortTabLabel: '4. Standard replikacji',
        title: 'Dlaczego współczesne replikacje celują w moc 90%–95%?',
        hudControlBadge: 'Scenariusz: Wysoka moc (n = 86 dla d = 0,50 → moc 90%)',
        kpiReadout: 'Moc 80% → 20% szans na fałszywy brak efektu  |  Moc 90% → tylko 10% ryzyka β',
        visualKind: 'power-80-vs-90',
        presetId: 'high-power',
        userAction:
          'Wczytaj scenariusz „Wysoka moc statystyczna (n = 86 na grupę)” i sprawdź wąski rozrzut losowanych prób wokół d = 0,50.',
        caseNarrative:
          'Przy mocy $80\\%$ nawet w dwóch idealnych badaniach prawdziwego efektu szansa, że jedno z nich da wynik nieistotny, wynosi ponad $30\\%$! Podniesienie mocy do **$90\\%\\text{–}95\\%$** sprawia, że oszacowanie $d$ jest precyzyjne, a ryzyko przeoczenia efektu spada poniżej $10\\%$.',
        observation:
          'Misja ukończona! Potrafisz już zaplanować liczebność próby do własnego projektu i pracy dyplomowej.',
      },
    ],
  },

  'lab-6': {
    id: 'lab-6',
    labNumber: 6,
    labBadge: 'Laboratorium 6',
    labTitle: 'Korelacja liniowa i wspólna wariancja',
    caseTitle: 'Misja: Lęk egzaminacyjny, koła Venna (R²) i sabotaż jednej obserwacji odstającej',
    caseContext:
      'Prześledzimy związek dwóch zmiennych ilościowych, nauczymy się odróżniać wartość r od procentu wspólnej wariancji R² na kołach Venna oraz sprawdzimy własnoręcznie, jak jedna skrajna osoba potrafi sfabrykować istotną korelację z czystego szumu!',
    estimatedMinutes: 3,
    steps: [
      {
        stepNumber: 1,
        shortTabLabel: '1. Kierunek i chmura',
        title: 'Silna korelacja ujemna (r = −0,75): jak czytać nachylenie chmury punktów',
        hudControlBadge: 'Scenariusz 3: Silna korelacja ujemna (r = −0,75, n = 35)',
        kpiReadout: 'r = −0,75  |  p < 0,001  |  Opadająca prosta najmniejszych kwadratów',
        visualKind: 'corr-negative-amas',
        presetId: 'strong-negative',
        userAction:
          'Wybierz scenariusz „3. Silna korelacja ujemna (r = -0,75, n = 35)” i włącz w lewym panelu „Pokaż odcinki reszt (błędów)”.',
        caseNarrative:
          'Tak właśnie wygląda zależność między lękiem matematycznym ($X$) a wynikiem kolokwium ($Y$): wyższym wartościom na osi poziomej towarzyszą niższe wartości na osi pionowej ($r < 0$). Pionowe odcinki reszt pokazują odległość każdego studenta od linii trendu.',
        observation:
          'Znak korelacji ($+$ lub $-$) mówi wyłącznie o kierunku nachylenia, a nie o sile związku — korelacja $r = -0{,}75$ jest silniejsza niż $r = +0{,}60$!',
      },
      {
        stepNumber: 2,
        shortTabLabel: '2. Koła Venna i R²',
        title: 'Pułapka intuicji: czy r = 0,70 oznacza 70% wspólnej zmienności?',
        hudControlBadge: 'Scenariusz 1 (r = 0,70)  →  Spójrz na Diagram Venna R² po prawej',
        kpiReadout: 'r = 0,70  →  Wspólna wariancja R² = 0,70² = 49% (a dla r = 0,50 tylko 25%!)',
        visualKind: 'corr-venn-r2',
        presetId: 'strong-positive',
        userAction:
          'Wczytaj scenariusz „1. Silna korelacja dodatnia (r = 0,70)” i przesuń suwak „Docelowa korelacja r” na 0,50, obserwując nakładanie się dwóch kół Venna!',
        caseNarrative:
          'Ludzki umysł przecenia siłę korelacji! Przy umiarkowanie wysokiej korelacji $r = 0{,}50$ część wspólna dwóch kół wariancji (**współczynnik determinacji $R^2 = r^2$**) wynosi zaledwie **$25\\%$**, co oznacza, że aż $75\\%$ zmienności $Y$ wynika z zupełnie innych czynników!',
        observation:
          'W każdym raporcie APA 7 obok współczynnika $r$ komentujemy jego kwadrat $R^2$ jako procent wspólnej wariancji.',
      },
      {
        stepNumber: 3,
        shortTabLabel: '3. Czysty szum (r = 0)',
        title: 'Brak związku liniowego: okrągła chmura punktów i pozioma linia',
        hudControlBadge: 'Scenariusz 4: Brak zależności liniowej (r = 0,00, n = 35)',
        kpiReadout: 'r = 0,00  |  R² = 0,0%  |  p = 1,000 (brak podstaw do odrzucenia H₀)',
        visualKind: 'corr-zero-cloud',
        presetId: 'zero-correlation',
        userAction:
          'Wybierz scenariusz „4. Brak zależności liniowej (r = 0,00, n = 35)”. Przygotuj kursor myszy (lub palec) nad prawym górnym rogiem wykresu!',
        caseNarrative:
          'Znajomość zmiennej $X$ nie daje tu absolutnie żadnej informacji o zmiennej $Y$ — najlepszą prognozą dla każdego uczestnika jest po prostu średnia pozioma $\\bar{y}$, a koła Venna stoją całkowicie osobno ($R^2 = 0\\%$).',
        observation:
          'Zaraz przekonasz się, jak łatwo zniszczyć ten stan jedną błędnie wpisaną liczbą w arkuszu danych!',
      },
      {
        stepNumber: 4,
        shortTabLabel: '4. Sabotaż (Outlier!)',
        title: 'Kliknij w róg wykresu! Jedna obserwacja odstająca fabrykuje p < 0,01',
        hudControlBadge: ' Kliknij na płótnie wykresu w prawym górnym rogu (X≈92, Y≈92)!',
        kpiReadout: 'Chmura r = 0,00 + 1 punkt odstający  →  r skacze powyżej +0,50 (p < 0,005)!',
        visualKind: 'corr-outlier-sabotage',
        presetId: 'outlier-effect',
        userAction:
          'Kliknij bezpośrednio w prawy górny róg wykresu przy r = 0 (lub wybierz „Scenariusz 5: Pozorna korelacja wywołana wartością odstającą”), a potem przeciągnij dodany pomarańczowy punkt w prawy dolny róg!',
        caseNarrative:
          'Niesamowite, prawda? Choć u $25$ badanych nie ma **żadnego** związku ($r = 0$), dodanie **jednej** skrajnej obserwacji $(92, 92)$ przyciąga jak magnes linię najmniejszych kwadratów i daje „wysoce istotną korelację dodatnią”! A gdy przeciągniesz ten sam jeden punkt do prawego dolnego rogu $(92, 8)$, korelacja natychmiast zmienia znak na silnie ujemną!',
        observation:
          'To dokładnie przypadek IV z Kwartetu Anscombe’a — dlatego obliczanie $r$ Pearsona w ciemno bez wykresu rozrzutu jest kardynalnym błędem.',
        checkpoint: {
          prompt:
            'Co należy zrobić, gdy na wykresie rozrzutu zauważysz jedną silną obserwację odstającą, która nie jest błędem wpisania danych?',
          options: [
            'Po cichu skasować wiersz z arkusza i nikomu o tym nie wspominać w artykule',
            'Przeprowadzić analizę wrażliwości (raportując wynik z punktem i bez niego) oraz zastosować odporną korelację rangową ρ Spearmana lub τ Kendalla',
          ],
          correctIndex: 1,
          feedback:
            'Wzorowo! Transparentna analiza wrażliwości oraz odporne współczynniki rangowe (Spearmana / Kendalla) chronią rzetelność wniosków.',
        },
      },
      {
        stepNumber: 5,
        shortTabLabel: '5. Małe r przy dużym N',
        title: 'Słaby związek (r = 0,22), ale duża próba (n = 150): istotność ≠ siła!',
        hudControlBadge: 'Scenariusz 2: Słaby związek istotny statystycznie (r = 0,22, n = 150)',
        kpiReadout: 'r(148) = 0,22; p = 0,007 (istotne!)  |  Ale R² = zaledwie 4,8%!',
        visualKind: 'corr-weak-large-n',
        presetId: 'weak-large-n',
        userAction:
          'Wczytaj scenariusz „2. Słaby związek istotny statystycznie (r = 0,22, n = 150)” i porównaj małą wartość p z niewielkim zazębieniem kół Venna.',
        caseNarrative:
          'Przy $N = 150$ osobach nawet bardzo rozproszona chmura punktów o korelacji $r = 0{,}22$ osiąga $p < 0{,}01$. Związek jest realny (nieprzypadkowy), ale wyjaśnia niespełna **$5\\%$ wariancji** ($R^2 = 0{,}048$).',
        observation:
          'Misja ukończona! Zawsze oddzielaj pewność istnienia związku (wartość $p$) od jego siły praktycznej ($r$ oraz $R^2$).',
      },
    ],
  },

  'lab-7': {
    id: 'lab-7',
    labNumber: 7,
    labBadge: 'Laboratorium 7',
    labTitle: 'Regresja liniowa prosta (2D) i wielokrotna (3D)',
    caseTitle: 'Misja: Od prostej 2D do płaszczyzny 3D, wybuchu VIF i odległości Cooka',
    caseContext:
      'Przewidujemy wynik egzaminu (Y) na podstawie godzin snu (X₁) oraz poziomu stresu (X₂). Zobaczymy geometrycznie, czym jest regresja wielokrotna w 3D, jak współliniowość chwieje płaszczyzną i jak odczytać gotową tabelę APA 7!',
    estimatedMinutes: 4,
    steps: [
      {
        stepNumber: 1,
        shortTabLabel: '1. Prosta MNK (2D)',
        title: 'Regresja prosta 2D: minimalizacja kwadratów pionowych reszt',
        hudControlBadge: 'Scenariusz 2: Czas nauki → Średnia ocen (2D, 1 predyktor)',
        kpiReadout: 'Tryb 2D  |  Ŷ = b₀ + b₁X₁  |  β₁ = r (dla jednego predyktora)',
        visualKind: 'reg-2d-ols',
        presetId: 'study-grades-simple',
        userAction:
          'Wczytaj scenariusz „2. Czas nauki → Średnia ocen (2D, 1 predyktor)” i zwróć uwagę na pionowe odcinki reszt łączące punkty z prostą regresji.',
        caseNarrative:
          'W modelu z jednym predyktorem **metoda najmniejszych kwadratów (MNK)** dobiera wyraz wolny $b_0$ i nachylenie $b_1$ tak, aby suma kwadratów pionowych błędów prognozy ($\\sum e_i^2$) była najmniejsza z możliwych. Spójrz na górny pasek KPI: w regresji prostej standaryzowana waga $\\beta_1$ jest co do setnej równa korelacji $r$!',
        observation:
          'Błąd standardowy estymacji ($s_e$) mówi Ci wprost, o ile punktów przeciętnie myli się prognoza modelu $\\hat{Y}$ względem rzeczywistych wyników studentów.',
      },
      {
        stepNumber: 2,
        shortTabLabel: '2. Płaszczyzna 3D',
        title: 'Przejście w 3D: dwa predyktory rozpinają płaszczyznę regresji!',
        hudControlBadge: 'Scenariusz 1: Sen i stres → Wynik egzaminu (3D)  →  Obróć scenę myszą!',
        kpiReadout: 'Ŷ = b₀ + b₁(Sen) + b₂(Stres)  |  b₁ > 0 (wznosi), b₂ < 0 (opada)',
        visualKind: 'reg-3d-plane',
        presetId: 'sleep-stress-exam',
        userAction:
          'Wybierz scenariusz „1. Sen i stres → Wynik egzaminu (3D)”, chwyć lewym przyciskiem myszy (lub palcem) scenę 3D i obróć ją, oglądając nachylenie płaszczyzny wzdłuż obu osi!',
        caseNarrative:
          'To geometryczna istota **regresji wielokrotnej**! Gdy patrzysz wzdłuż krawędzi osi `Godziny snu` (przy stałym poziomie stresu!), płaszczyzna wznosi się w górę ($b_1 > 0$). Gdy obrócisz kamerę wzdłuż krawędzi `Poziom stresu` (przy stałej liczbie godzin snu!), płaszczyzna opada w dół ($b_2 < 0$).',
        observation:
          'Właśnie dlatego współczynnik $b_1$ oznacza zmianę $\\hat{Y}$ przy wzroście $X_1$ o 1 jednostkę *pod warunkiem utrzymania $X_2$ na stałym poziomie*!',
      },
      {
        stepNumber: 3,
        shortTabLabel: '3. Wybuch VIF!',
        title: 'Pułapka współliniowości (r_X1X2 = 0,90): dlaczego płaszczyzna traci równowagę?',
        hudControlBadge: 'Scenariusz 3: Efekt współliniowości (Wysoki VIF > 5)  →  Obróć od góry!',
        kpiReadout: 'r(X₁, X₂) = 0,90  →  VIF = 5,26 (czerwony alarm!)  →  Ogromne SE(b)',
        visualKind: 'reg-vif-explosion',
        presetId: 'multicollinearity-demo',
        userAction:
          'Wczytaj scenariusz „3. Efekt współliniowości (Wysoki VIF > 5)” i obróć scenę 3D tak, by spojrzeć z góry na podstawę (X₁, X₂). Następnie przesuń suwak „Korelacja predyktorów” do 0,95!',
        caseNarrative:
          'Spójrz na podstawę wykresu 3D: ponieważ `Praca własna` i `Czas z podręcznikiem` są niemal identyczne ($r = 0{,}90$), wszystkie punkty ułożyły się w wąską „deskę” na przekątnej! Płaszczyzna regresji opiera się jak blat stołu na jednej cienkiej listwie — lekki szum chwieje jej bokami na wszystkie strony! W tabeli APA zobaczysz skutek: **czynnik rozdęcia wariancji $VIF > 5$**, napompowane błędy standardowe $SE(b)$ i nieistotne wartości $p$ pojedynczych predyktorów mimo wysokiego $R^2$ całego modelu!',
        observation:
          'Nigdy nie wrzucaj do jednego modelu dwóch miar mierzących niemal ten sam konstrukt — zawsze sprawdzaj kolumnę $VIF$ ($< 5$).',
        checkpoint: {
          prompt:
            'Model regresji jako całość jest wysoce istotny (F ma p < 0,001, R² = 0,48), ale w tabeli współczynników żaden z dwóch predyktorów nie jest istotny (oba mają p > 0,20), a VIF = 11,2. Co się stało?',
          options: [
            'Wystąpiła silna współliniowość (redundancja) predyktorów, która rozdęła błędy standardowe SE(b)',
            'W próbie jest zbyt duża moc statystyczna',
          ],
          correctIndex: 0,
          feedback:
            'Strzał w dziesiątkę! Wysokie R² całego modelu przy nieistotnych pojedynczych wagach i wysokim VIF to podręcznikowy objaw współliniowości.',
        },
      },
      {
        stepNumber: 4,
        shortTabLabel: '4. Odległość Cooka',
        title: 'Obserwacja wpływowa (Dᵢ > 0,50): jeden punkt wygina całą płaszczyznę!',
        hudControlBadge: 'Scenariusz 5: Obserwacja wpływowa  →  Zakładka Diagnostyka (Cook’s D)',
        kpiReadout: 'Czerwony punkt o dużej dźwigni i reszcie  →  Dᵢ > 0,50!',
        visualKind: 'reg-cooks-outlier',
        presetId: 'influential-outlier',
        userAction:
          'Wczytaj scenariusz „5. Obserwacja wpływowa (wysoka odległość Cooka Dᵢ)”, znajdź czerwony punkt w rogu 3D, a następnie kliknij w karcie diagnostycznej „Usuń punkt”, obserwując, jak płaszczyzna i równanie wracają na właściwe miejsce!',
        caseNarrative:
          'Osoba o skrajnej kombinacji predyktorów (wysoka **dźwignia $h_i$**) i jednocześnie nietypowym wyniku $Y$ (duża **reszta $e_i$**) osiąga wysoką **odległość Cooka ($D_i > 0{,}50$)**, samodzielnie wyginając nachylenie płaszczyzny MNK!',
        observation:
          'W karcie „Diagnostyka założeń” pod wykresem sprawdzisz również animację układania się reszt w krzywą Gaussa oraz wzorce heteroskedastyczności („lejek”) i nieliniowości („U”).',
      },
      {
        stepNumber: 5,
        shortTabLabel: '5. Tabela APA 7 i sr²',
        title: 'Generator tabeli APA 7 oraz udział unikalny predyktorów (ΔR² = sr²)',
        hudControlBadge: 'Karta pod wykresem: Tabela wyników w standardzie APA 7',
        kpiReadout: 'Porównanie siły: |β₁| vs |β₂|  |  Unikalny wkład do R²: sr² = ΔR²',
        visualKind: 'reg-apa-report',
        presetId: 'sleep-stress-exam',
        userAction:
          'Wróć do scenariusza „1. Sen i stres → Wynik egzaminu” i przewiń do karty „Tabela wyników regresji w standardzie APA 7” oraz zakładki „Wagi β, sr² i przyrost ΔR²”.',
        caseNarrative:
          'Pod wykresem symulator na żywo składa kompletną tabelę publikacyjną APA 7 wraz z gotowym akapitem interpretacji po polsku! Porównaj w niej kolumny $b$ (do podstawiania do równania predykcji), $\\beta$ (do porównania siły predyktorów) oraz $sr^2$ (unikalny przyrost $\\Delta R^2$).',
        observation:
          'Misja ukończona! Opanowałeś wszystkie 7 interaktywnych laboratoriów kursu metodologii i statystyki.',
      },
    ],
  },
};

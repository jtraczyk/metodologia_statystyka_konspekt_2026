/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CourseThematicBlock {
  id: 'part-1' | 'part-2' | 'part-3' | 'part-4';
  partLabel: string;
  title: string;
  shortTitle: string;
  description: string;
  moduleNumbers: number[];
  relatedLabNumbers: number[];
}

export interface ModuleStudyMeta {
  slug: string;
  partId: 'part-1' | 'part-2' | 'part-3' | 'part-4';
  partBadge: string;
  learningGoals: string[];
  protocolAnchorId?: string;
  tutorialAnchors?: { id: string; label: string }[];
  relatedDataset?: { file: string; label: string };
  relatedExercise?: { slug: string; label: string };
}

export const COURSE_BLOCKS: CourseThematicBlock[] = [
  {
    id: 'part-1',
    partLabel: 'Część I',
    title: 'Podstawy metodologii i pomiaru',
    shortTitle: 'Podstawy i pomiar',
    description:
      'Epistemologia psychologii naukowej, budowa teorii i formułowanie falsyfikowalnych hipotez, operacjonalizacja zmiennych, skale Stevensa oraz dobór próby.',
    moduleNumbers: [1, 2, 3],
    relatedLabNumbers: [],
  },
  {
    id: 'part-2',
    partLabel: 'Część II',
    title: 'Opis danych i wnioskowanie z próby',
    shortTitle: 'Opis danych i CTG',
    description:
      'Miary tendencji centralnej i dyspersji, rozkład normalny, skośność, kurtoza, wykresy diagnostyczne, centralne twierdzenie graniczne oraz przedziały ufności.',
    moduleNumbers: [4, 5],
    relatedLabNumbers: [1, 2, 3, 4],
  },
  {
    id: 'part-3',
    partLabel: 'Część III',
    title: 'Plany badawcze i kontrola trafności',
    shortTitle: 'Plany i trafność',
    description:
      'Model eksperymentalny, quasi-eksperymentalny i korelacyjny, rodzaje trafności oraz rzetelności pomiaru, randomizacja i kontrola zmiennych ubocznych.',
    moduleNumbers: [6, 7],
    relatedLabNumbers: [],
  },
  {
    id: 'part-4',
    partLabel: 'Część IV',
    title: 'Modele statystyczne, otwarta nauka i etyka',
    shortTitle: 'Modele, moc i etyka',
    description:
      'Testy t Studenta i Welcha, analiza korelacji i regresji liniowej z raportowaniem APA 7, wielkość efektu, moc statystyczna, replikacje oraz etyka badań.',
    moduleNumbers: [8, 9, 10, 11, 12],
    relatedLabNumbers: [5, 6, 7],
  },
];

export const MODULE_STUDY_META: Record<string, ModuleStudyMeta> = {
  '01-nauka-a-wiedza-potoczna': {
    slug: '01-nauka-a-wiedza-potoczna',
    partId: 'part-1',
    partBadge: 'Część I · Podstawy metodologii i pomiaru',
    learningGoals: [
      'Odróżniać twierdzenia wiedzy naukowej od przekonań potocznych oraz pseudonauki.',
      'Rozpoznawać wpływ efektu potwierdzenia, złudzenia pewności wstecznej i błędu przeżywalności.',
      'Wyjaśniać rolę randomizacji oraz aktywnego warunku kontrolnego w weryfikacji skuteczności interwencji.',
    ],
    relatedDataset: {
      file: 'interwencja-wyobrazeniowa-fit.csv',
      label: 'interwencja-wyobrazeniowa-fit.csv (N = 120)',
    },
    relatedExercise: {
      slug: 'cwiczenie-05',
      label: 'Ćwiczenie 5: Plany badawcze i zagrożenia dla trafności',
    },
  },

  '02-teoria-model-i-hipotezy': {
    slug: '02-teoria-model-i-hipotezy',
    partId: 'part-1',
    partBadge: 'Część I · Podstawy metodologii i pomiaru',
    learningGoals: [
      'Rozróżniać poziom teorii naukowej, modelu teoretycznego oraz konstruktu.',
      'Stosować kryterium falsyfikowalności Poppera i wyjaśniać probabilistyczny sens wartości p wobec H₀.',
      'Formułować poprawne hipotezy kierunkowe i bezkierunkowe na poziomie teoretycznym oraz operacyjnym.',
    ],
    relatedExercise: {
      slug: 'cwiczenie-02',
      label: 'Ćwiczenie 2: Formułowanie i korekta hipotez',
    },
  },

  '03-operacjonalizacja-pomiar-i-proba': {
    slug: '03-operacjonalizacja-pomiar-i-proba',
    partId: 'part-1',
    partBadge: 'Część I · Podstawy metodologii i pomiaru',
    learningGoals: [
      'Określać status zmiennych w planie badawczym (ZN, ZZ, predyktor, zmienna kryterialna, zmienna zakłócająca).',
      'Rozpoznawać poziomy pomiaru w taksonomii S. S. Stevensa i dobierać do nich uprawnione operacje.',
      'Odróżniać losowy oraz nielosowy dobór próby z populacji od procedury randomizacji do warunków.',
    ],
    relatedDataset: {
      file: 'lek-matematyczny-amas.csv',
      label: 'lek-matematyczny-amas.csv (N = 100)',
    },
    relatedExercise: {
      slug: 'cwiczenie-01',
      label: 'Ćwiczenie 1: Rozpoznawanie zmiennych i skal',
    },
  },

  '04-statystyka-opisowa-i-wizualizacja': {
    slug: '04-statystyka-opisowa-i-wizualizacja',
    partId: 'part-2',
    partBadge: 'Część II · Opis danych i wnioskowanie z próby',
    learningGoals: [
      'Dobierać miary tendencji centralnej (Mo, Me, M) i dyspersji (IQR, SD, CV) do skali i kształtu rozkładu.',
      'Interpretować regułę trzech sigm, wynik standaryzowany z oraz miary skośności i kurtozy.',
      'Oceniać strukturę danych na wykresach skrzynkowych, wiolinowych, punktach z rozproszeniem i wykresie Q–Q.',
    ],
    tutorialAnchors: [
      { id: 'samouczek-lab-3', label: 'Samouczek Lab 3: Rozkłady i Q–Q' },
      { id: 'samouczek-lab-1', label: 'Samouczek Lab 1: Wykresy i rozrzut' },
    ],
    relatedDataset: {
      file: 'lek-matematyczny-amas.csv',
      label: 'lek-matematyczny-amas.csv (N = 100)',
    },
    relatedExercise: {
      slug: 'cwiczenie-06',
      label: 'Ćwiczenie 6: Mity o p, SE i rozrzucie danych',
    },
  },

  '05-rozklad-z-proby-ctg-i-przedzialy-ufnosci': {
    slug: '05-rozklad-z-proby-ctg-i-przedzialy-ufnosci',
    partId: 'part-2',
    partBadge: 'Część II · Opis danych i wnioskowanie z próby',
    learningGoals: [
      'Wyjaśniać znaczenie centralnego twierdzenia granicznego (CTG) dla rozkładu średnich z prób.',
      'Odróżniać odchylenie standardowe próby (SD) od błędu standardowego średniej (SE = s / √n).',
      'Poprawnie interpretować 95% przedział ufności w ujęciu częstościowym oraz jego związek z wartością p.',
    ],
    tutorialAnchors: [
      { id: 'samouczek-lab-2', label: 'Samouczek Lab 2: Twierdzenie graniczne' },
      { id: 'samouczek-lab-4', label: 'Samouczek Lab 4: Przedziały ufności' },
    ],
    relatedExercise: {
      slug: 'cwiczenie-06',
      label: 'Ćwiczenie 6: Pięć mitów o wartości p, SE i 95% CI',
    },
  },

  '06-modele-badawcze-eksperyment-a-korelacja': {
    slug: '06-modele-badawcze-eksperyment-a-korelacja',
    partId: 'part-3',
    partBadge: 'Część III · Plany badawcze i kontrola trafności',
    learningGoals: [
      'Wskazywać trzy warunki wnioskowania przyczynowo-skutkowego oraz elementy triady eksperymentalnej.',
      'Porównywać nurt eksperymentalny i korelacyjny w ujęciu L. J. Cronbacha.',
      'Odróżniać prawdziwy eksperyment (laboratoryjny i terenowy) od planu quasi-eksperymentalnego i grup naturalnych.',
    ],
    relatedExercise: {
      slug: 'cwiczenie-05',
      label: 'Ćwiczenie 5: Detektyw planów badawczych i trafności',
    },
  },

  '07-trafnosc-rzetelnosc-i-kontrola': {
    slug: '07-trafnosc-rzetelnosc-i-kontrola',
    partId: 'part-3',
    partBadge: 'Część III · Plany badawcze i kontrola trafności',
    learningGoals: [
      'Wyjaśniać relację między rzetelnością pomiaru a trafnością (dlaczego rzetelność nie gwarantuje trafności).',
      'Diagnozować zagrożenia dla trafności teoretycznej, wewnętrznej, zewnętrznej i ekologicznej (w tym regresję do średniej).',
      'Dobierać warianty randomizacji (prosta, blokowa, dobór wiązany) oraz procedury zaślepienia i kontrbalansowania.',
    ],
    relatedExercise: {
      slug: 'cwiczenie-10',
      label: 'Ćwiczenie 10: Pułapki psychometryczne i kontrola eksperymentalna',
    },
  },

  '08-porownywanie-grup-test-t': {
    slug: '08-porownywanie-grup-test-t',
    partId: 'part-4',
    partBadge: 'Część IV · Modele statystyczne, otwarta nauka i etyka',
    learningGoals: [
      'Rozpoznawać sytuacje wymagające testu t dla jednej próby, prób niezależnych (Studenta / Welcha) i prób zależnych.',
      'Weryfikować założenia normalności i jednorodności wariancji (test Levene’a) oraz dobierać alternatywy nieparametryczne.',
      'Przeprowadzać 6-etapową analizę w jamovi / R i redagować kompletny opis wyników w standardzie APA 7.',
    ],
    protocolAnchorId: 'protokol-analizy-krok-po-kroku-test-t-dla-prob-niezaleznych-od-surowych-danych-do-raportu-apa-7',
    tutorialAnchors: [{ id: 'samouczek-lab-5', label: 'Samouczek Lab 5: Test t i błędy α / β' }],
    relatedDataset: {
      file: 'interwencja-wyobrazeniowa-fit.csv',
      label: 'interwencja-wyobrazeniowa-fit.csv (N = 120)',
    },
    relatedExercise: {
      slug: 'cwiczenie-08',
      label: 'Ćwiczenie 8: Recenzja wadliwego raportu z testu t (APA 7)',
    },
  },

  '09-korelacja-i-wspolzmiennosc': {
    slug: '09-korelacja-i-wspolzmiennosc',
    partId: 'part-4',
    partBadge: 'Część IV · Modele statystyczne, otwarta nauka i etyka',
    learningGoals: [
      'Interpretować współczynniki r Pearsona, R², ρ Spearmana, τ Kendalla oraz test niezależności χ².',
      'Identyfikować zagrożenia korelacji liniowej (nieliniowość, wartości odstające, korelacje pozorne i zmienne zakłócające).',
      'Odróżniać korelację zerowego rzędu od korelacji cząstkowej i semicząstkowej (sr) oraz raportować macierz APA 7.',
    ],
    protocolAnchorId: 'protokol-analizy-krok-po-kroku-korelacja-dwuzmiennowa-i-macierz-korelacji-apa-7',
    tutorialAnchors: [{ id: 'samouczek-lab-6', label: 'Samouczek Lab 6: Korelacja i wartości odstające' }],
    relatedDataset: {
      file: 'sen-stres-koncentracja.csv',
      label: 'sen-stres-koncentracja.csv (N = 150)',
    },
    relatedExercise: {
      slug: 'cwiczenie-07',
      label: 'Ćwiczenie 7: Zmienna zakłócająca i korelacja cząstkowa',
    },
  },

  '10-regresja-liniowa-i-diagnostyka': {
    slug: '10-regresja-liniowa-i-diagnostyka',
    partId: 'part-4',
    partBadge: 'Część IV · Modele statystyczne, otwarta nauka i etyka',
    learningGoals: [
      'Rozróżniać rolę niestandaryzowanych współczynników b, wag standaryzowanych β oraz udziału unikalnego sr² = ΔR².',
      'Przeprowadzać diagnostykę założeń MNK: liniowości, normalności i homoskedastyczności reszt, VIF oraz odległości Cooka.',
      'Budować i raportować w standardzie APA 7 modele regresji prostej, wielokrotnej i hierarchicznej (test F oraz ΔF).',
    ],
    protocolAnchorId: 'protokol-analizy-krok-po-kroku-regresja-prosta-wielokrotna-i-hierarchiczna-od-zalozen-do-tabeli-i-raportu-apa-7',
    tutorialAnchors: [{ id: 'samouczek-lab-7', label: 'Samouczek Lab 7: Regresja 2D / 3D i diagnostyka' }],
    relatedDataset: {
      file: 'covid-ryzyko-intencje.csv',
      label: 'covid-ryzyko-intencje.csv (N = 245)',
    },
    relatedExercise: {
      slug: 'cwiczenie-03',
      label: 'Ćwiczenie 3 (Część B): Raportowanie tabeli regresji',
    },
  },

  '11-wielkosc-efektu-moc-i-otwarta-nauka': {
    slug: '11-wielkosc-efektu-moc-i-otwarta-nauka',
    partId: 'part-4',
    partBadge: 'Część IV · Modele statystyczne, otwarta nauka i etyka',
    learningGoals: [
      'Interpretować miary wielkości efektu (d Cohena, g Hedgesa, R²) niezależnie od liczebności próby.',
      'Planować liczebność próby na podstawie analizy mocy a priori (1 − β) i wyjaśniać zjawisko przeszacowania efektu.',
      'Rozpoznawać wątpliwe praktyki badawcze (p-hacking, HARKing) i stosować zasady prerejestracji oraz raportów rejestrowanych.',
    ],
    tutorialAnchors: [{ id: 'samouczek-lab-5-power', label: 'Samouczek Lab 5: Analiza mocy i wielkość próby' }],
    relatedExercise: {
      slug: 'cwiczenie-09',
      label: 'Ćwiczenie 9: Kryzys replikacyjny, QRP i prerejestracja',
    },
  },

  '12-zrodla-danych-i-etyka-badan': {
    slug: '12-zrodla-danych-i-etyka-badan',
    partId: 'part-4',
    partBadge: 'Część IV · Modele statystyczne, otwarta nauka i etyka',
    learningGoals: [
      'Dobierać adekwatne źródła danych (protokoły jakościowe, psychofizjologia, neuroobrazowanie, dane archiwalne, modele LLM).',
      'Stosować standardy etyczne PTP i APA dotyczące świadomej zgody, dobrowolności, decepcji, procedury odkłamania i anonimizacji.',
      'Odróżniać rzetelną parafrazę akademicką i cytat dosłowny od plagiatu dosłownego oraz mozaikowego.',
    ],
    relatedExercise: {
      slug: 'cwiczenie-04',
      label: 'Ćwiczenie 4: Etyka badań i parafrazowanie naukowe',
    },
  },
};

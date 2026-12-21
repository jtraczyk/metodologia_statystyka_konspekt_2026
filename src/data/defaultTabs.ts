/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppTab } from '../types/appTab';

const REPO_URL = 'https://github.com/jtraczyk/metodologia_statystyka_2026';
const LIVE_URL = 'https://jtraczyk.github.io/metodologia_statystyka_2026/';
const AUTHOR = 'dr hab. Jakub Traczyk, prof. USWPS';

export const APPS_DATA: AppTab[] = [
  {
    id: 'konspekt-kursu',
    tabNumber: 0,
    title: 'Konspekt kursu: Metodologia i statystyka',
    shortName: 'Konspekt kursu',
    subtitle: '12 modułów tematycznych od epistemologii i planów badawczych po regresję i etykę',
    description:
      'Podręcznikowy konspekt kursu wzbogacony o studia przypadków z wykładów, intuicje statystyczne oraz bezpośrednie przejścia do 7 laboratoriów symulacyjnych.',
    githubUrl: REPO_URL,
    liveUrl: LIVE_URL,
    badge: 'Podręcznik',
    iconName: 'BookOpen',
    tags: ['Konspekt', 'Metodologia', 'Statystyka', 'APA 7', 'SWPS'],
    author: AUTHOR,
  },
  {
    id: 'statystyki-opisowe',
    tabNumber: 1,
    title: 'Statystyki opisowe i wykres skrzynkowy',
    shortName: 'Statystyki opisowe',
    subtitle: 'Wykresy skrzynkowe, wiolinowe i punkty z losowym rozproszeniem',
    description:
      'Interaktywne laboratorium do analizy miar tendencji centralnej i dyspersji (M, SD, Me, IQR) na wykresach skrzynkowych, wiolinowych oraz chmurach punktów.',
    githubUrl: REPO_URL,
    liveUrl: LIVE_URL,
    badge: 'Laboratorium 1',
    iconName: 'BarChart2',
    tags: ['Statystyka opisowa', 'Wykres skrzynkowy', 'Wykres wiolinowy', 'IQR'],
    author: AUTHOR,
  },
  {
    id: 'centralne-twierdzenie-graniczne',
    tabNumber: 2,
    title: 'Centralne twierdzenie graniczne (CTG)',
    shortName: 'Twierdzenie graniczne',
    subtitle: 'Rozkład średnich z prób i błąd standardowy średniej (SE) a rozkład populacji',
    description:
      'Interaktywna symulacja losowania prób z populacji normalnej, prawoskośnej, jednostajnej i dwumodalnej demonstrująca centralne twierdzenie graniczne.',
    githubUrl: REPO_URL,
    liveUrl: LIVE_URL,
    badge: 'Laboratorium 2',
    iconName: 'Activity',
    tags: ['CTG', 'Błąd standardowy SE', 'Rozkład średnich', 'Symulacja'],
    author: AUTHOR,
  },
  {
    id: 'rozklady-zmiennych',
    tabNumber: 3,
    title: 'Rozkłady zmiennych i wykres kwantylowy (Q–Q)',
    shortName: 'Rozkłady i Q–Q',
    subtitle: 'Rozkład normalny, skośność, kurtoza, standaryzacja z oraz wykres Q–Q',
    description:
      'Interaktywne laboratorium do badania parametrów rozkładu normalnego, skośności, kurtozy, reguły trzech sigm oraz oceny normalności na wykresie kwantylowym Q–Q.',
    githubUrl: REPO_URL,
    liveUrl: LIVE_URL,
    badge: 'Laboratorium 3',
    iconName: 'LineChart',
    tags: ['Rozkład normalny', 'Skośność', 'Kurtoza', 'Wykres Q–Q', 'Standaryzacja z'],
    author: AUTHOR,
  },
  {
    id: 'przedzialy-ufnosci',
    tabNumber: 4,
    title: 'Przedziały ufności i taniec wartości p',
    shortName: 'Przedziały ufności',
    subtitle: 'Estymacja przedziałowa, pokrycie parametru μ i zmienność wartości p',
    description:
      'Symulacja częstościowej interpretacji przedziałów ufności (np. 95% CI) oraz niestabilności wartości p w kolejnych próbach losowych.',
    githubUrl: REPO_URL,
    liveUrl: LIVE_URL,
    badge: 'Laboratorium 4',
    iconName: 'GitCommit',
    tags: ['Przedział ufności', 'Wartość p', 'Estymacja', 'Błąd I rodzaju'],
    author: AUTHOR,
  },
  {
    id: 'porownanie-dwoch-srednich',
    tabNumber: 5,
    title: 'Porównanie dwóch średnich i moc statystyczna',
    shortName: 'Test t i moc testu',
    subtitle: 'Błąd I i II rodzaju, moc statystyczna (1 − β) oraz wielkość efektu d Cohena',
    description:
      'Wizualizacja rozkładów H₀ i H₁ dla testu t Studenta i testu z, macierzy decyzji statystycznych, błędów I (α) i II (β) rodzaju, mocy statystycznej oraz d Cohena.',
    githubUrl: REPO_URL,
    liveUrl: LIVE_URL,
    badge: 'Laboratorium 5',
    iconName: 'Scale',
    tags: ['Test t Studenta', 'Moc statystyczna', 'Błąd I i II rodzaju', 'd Cohena', 'Wartość p'],
    author: AUTHOR,
  },
  {
    id: 'korelacja',
    tabNumber: 6,
    title: 'Korelacja liniowa i wspólna wariancja',
    shortName: 'Korelacja',
    subtitle: 'Współczynnik r Pearsona, wartości odstające, reszty oraz diagram Venna (R²)',
    description:
      'Laboratorium badania współzmienności dwóch zmiennych ilościowych, wrażliwości r Pearsona na obserwacje odstające oraz współczynnika determinacji R².',
    githubUrl: REPO_URL,
    liveUrl: LIVE_URL,
    badge: 'Laboratorium 6',
    iconName: 'GitCompare',
    tags: ['Korelacja r Pearsona', 'Współczynnik determinacji R²', 'Wartości odstające'],
    author: AUTHOR,
  },
  {
    id: 'regresja-liniowa',
    tabNumber: 7,
    title: 'Regresja liniowa prosta (2D) i wielokrotna (3D)',
    shortName: 'Regresja liniowa',
    subtitle: 'Metoda najmniejszych kwadratów, tabela APA 7, VIF, sr² oraz odległość Cooka',
    description:
      'Wizualizacja regresji prostej 2D i wielokrotnej 3D (2 predyktory), raportowanie APA 7, współliniowość (VIF), korelacja semicząstkowa (sr²), homoskedastyczność i odległość Cooka.',
    githubUrl: REPO_URL,
    liveUrl: LIVE_URL,
    badge: 'Laboratorium 7',
    iconName: 'Box',
    tags: ['Regresja wielokrotna 3D', 'APA 7', 'VIF', 'sr²', 'Odległość Cooka'],
    author: AUTHOR,
  },
];

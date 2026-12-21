/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createContext, useContext } from 'react';
import { PortalTabNumber } from '../types/appTab';

export interface ActiveLabTutorialState {
  tutorialId: string;
  stepIndex: number;
}

export interface PortalNavigationContextValue {
  openKonspektChapter: (slug: string) => void;
  openGlossary: (initialQuery?: string) => void;
  selectPortalTab: (tab: PortalTabNumber) => void;
  activeTutorial: ActiveLabTutorialState | null;
  launchLabTutorial: (tab: PortalTabNumber, tutorialId: string, stepIndex?: number) => void;
  setTutorialStep: (stepIndex: number) => void;
  closeTutorial: () => void;
}

export const PortalNavigationContext = createContext<PortalNavigationContextValue>({
  openKonspektChapter: () => {},
  openGlossary: () => {},
  selectPortalTab: () => {},
  activeTutorial: null,
  launchLabTutorial: () => {},
  setTutorialStep: () => {},
  closeTutorial: () => {},
});

export const usePortalNavigation = () => useContext(PortalNavigationContext);

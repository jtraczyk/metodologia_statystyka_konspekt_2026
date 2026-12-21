/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext } from 'react';

export interface PortalNavigationContextValue {
  openKonspektChapter: (slug: string) => void;
  openGlossary: (initialQuery?: string) => void;
}

export const PortalNavigationContext = createContext<PortalNavigationContextValue>({
  openKonspektChapter: () => {},
  openGlossary: () => {},
});

export const usePortalNavigation = () => useContext(PortalNavigationContext);

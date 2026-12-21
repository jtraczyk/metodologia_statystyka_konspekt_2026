/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PortalTabNumber = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface AppTab {
  id: string;
  tabNumber: PortalTabNumber;
  title: string;
  shortName: string;
  subtitle: string;
  description: string;
  githubUrl: string;
  liveUrl: string;
  badge: string;
  iconName: 'BookOpen' | 'BarChart2' | 'Activity' | 'LineChart' | 'GitCommit' | 'Scale' | 'GitCompare' | 'Box';
  tags: string[];
  author: string;
}

import type { HTMLAttributes, ReactNode } from 'react';

export interface OverflowListProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  id?: string;
  testId?: string;
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  /** Rendered after the visible items when some do not fit. */
  renderOverflow: (hiddenItems: T[]) => ReactNode;
  /** Never show fewer than this many items. */
  minVisible?: number;
  /** Gap between items in px. Must match the CSS gap. */
  gap?: number;
}

export interface CountVisibleInput {
  itemWidths: number[];
  overflowWidth: number;
  containerWidth: number;
  gap: number;
  minVisible: number;
}

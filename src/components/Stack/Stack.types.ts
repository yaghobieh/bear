import type { HTMLAttributes, ReactNode } from 'react';

export type StackDirection = 'row' | 'column';
export type StackSpacing = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8;
export type StackAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
export type StackJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  id?: string;
  testId?: string;
  children?: ReactNode;
  /** Main axis. `column` is vertical (VStack), `row` is horizontal (HStack). */
  direction?: StackDirection;
  /** Gap between children (theme spacing step). */
  spacing?: StackSpacing;
  align?: StackAlign;
  justify?: StackJustify;
  /** Let children wrap onto the next line. */
  wrap?: boolean;
  /** Element rendered between every pair of children. */
  divider?: ReactNode;
  /** Stretch to the full width of the parent. */
  fullWidth?: boolean;
}

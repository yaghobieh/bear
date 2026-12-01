import type { HTMLAttributes, ReactNode, TdHTMLAttributes, ThHTMLAttributes } from 'react';

export type TableSize = 'sm' | 'md' | 'lg';
export type TableVariant = 'default' | 'striped' | 'bordered';
export type TableCellAlign = 'left' | 'center' | 'right';

export interface TableContextValue {
  size: TableSize;
}

export interface TableProps extends HTMLAttributes<HTMLTableElement> {
  id?: string;
  testId?: string;
  children: ReactNode;
  size?: TableSize;
  variant?: TableVariant;
  /** Highlight a row on hover. */
  hoverable?: boolean;
  /** Keep the header visible while the body scrolls. */
  stickyHeader?: boolean;
  /** Caption read by screen readers and shown above the table. */
  caption?: ReactNode;
}

export interface TableSectionProps extends HTMLAttributes<HTMLTableSectionElement> {
  testId?: string;
  children: ReactNode;
}

export interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  testId?: string;
  children: ReactNode;
  selected?: boolean;
}

export interface TableCellProps
  extends Omit<TdHTMLAttributes<HTMLTableCellElement>, 'align'>,
    Pick<ThHTMLAttributes<HTMLTableCellElement>, 'scope'> {
  testId?: string;
  children?: ReactNode;
  /** Render a `th` (header cell). */
  header?: boolean;
  align?: TableCellAlign;
}

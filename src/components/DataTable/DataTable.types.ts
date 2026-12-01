import type { ReactNode } from 'react';

export interface DataTableColumn<T> {
  /** Unique key for the column */
  key: string;
  /** Header text */
  header: ReactNode;
  /** Accessor function to get cell value */
  accessor?: (row: T) => ReactNode;
  /** Cell renderer */
  cell?: (row: T, index: number) => ReactNode;
  /** Column width */
  width?: string | number;
  /** Text alignment */
  align?: 'left' | 'center' | 'right';
  /** Whether column is sortable */
  sortable?: boolean;
  /** Whether to hide on mobile */
  hideOnMobile?: boolean;
}

export interface DataTableProps<T> {
  id?: string;
  /** Column definitions */
  columns: DataTableColumn<T>[];
  /** Table data */
  data: T[];
  /** Unique key accessor for rows */
  rowKey: (row: T, index: number) => string | number;
  /** Table variant */
  variant?: 'simple' | 'striped' | 'bordered';
  /** Whether table is loading */
  loading?: boolean;
  /** Empty state content */
  emptyContent?: ReactNode;
  /** Row click handler */
  onRowClick?: (row: T, index: number) => void;
  /** Whether rows are clickable */
  clickable?: boolean;
  /** Current sort column key */
  sortColumn?: string;
  /** Sort direction */
  sortDirection?: 'asc' | 'desc';
  /** Sort change handler */
  onSort?: (column: string) => void;
  /** Whether to use compact spacing */
  compact?: boolean;
  /** Whether header is sticky */
  stickyHeader?: boolean;
  /** Max height for scrollable body */
  maxHeight?: string | number;
  /** Show a checkbox column for row selection */
  selectable?: boolean;
  /** Controlled selected row keys */
  selectedKeys?: Array<string | number>;
  /** Called with the new list of selected keys */
  onSelectionChange?: (keys: Array<string | number>) => void;
  /** Replaceable accessibility labels */
  translations?: DataTableTranslations;
  /** Custom class name */
  className?: string;
  /** Test ID */
  testId?: string;
}

export interface DataTableTranslations {
  selectAll?: string;
  selectRow?: string;
}


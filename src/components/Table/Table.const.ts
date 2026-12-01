import type { TableCellAlign, TableSize, TableVariant } from './Table.types';

export const COMPONENT_NAME_TABLE = 'Table';
export const TABLE_ROOT_CLASS = 'Bear-Table';
export const TABLE_DEFAULT_SIZE: TableSize = 'md';

export const TABLE_SIZE_CELL_CLASSES: Record<TableSize, string> = {
  sm: 'bear-px-3 bear-py-1.5 bear-text-xs',
  md: 'bear-px-4 bear-py-2.5 bear-text-sm',
  lg: 'bear-px-5 bear-py-3.5 bear-text-base',
};

export const TABLE_VARIANT_CLASSES: Record<TableVariant, string> = {
  default: '',
  striped: `${TABLE_ROOT_CLASS}--striped`,
  bordered: `${TABLE_ROOT_CLASS}--bordered`,
};

export const TABLE_ALIGN_CLASSES: Record<TableCellAlign, string> = {
  left: 'bear-text-left',
  center: 'bear-text-center',
  right: 'bear-text-right',
};

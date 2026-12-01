import { forwardRef } from 'react';
import { cn } from '@utils';
import type { TableCellProps } from './Table.types';
import { TABLE_ALIGN_CLASSES, TABLE_ROOT_CLASS, TABLE_SIZE_CELL_CLASSES } from './Table.const';
import { useTableContext } from './Table.context';

export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>((props, ref) => {
  const { testId, children, header = false, align = 'left', scope, className, ...rest } = props;
  const { size } = useTableContext();
  const Tag = header ? 'th' : 'td';

  return (
    <Tag
      {...rest}
      ref={ref}
      data-testid={testId}
      scope={header ? scope ?? 'col' : undefined}
      className={cn(
        header ? `${TABLE_ROOT_CLASS}__header-cell` : `${TABLE_ROOT_CLASS}__cell`,
        TABLE_SIZE_CELL_CLASSES[size],
        TABLE_ALIGN_CLASSES[align],
        className
      )}
    >
      {children}
    </Tag>
  );
});

TableCell.displayName = 'TableCell';

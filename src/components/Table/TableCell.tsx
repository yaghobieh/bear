import { forwardRef } from 'react';
import { cn } from '@utils';
import type { TableCellProps } from './Table.types';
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
        header ? 'Bear-Table__header-cell' : 'Bear-Table__cell',
        `Bear-Table__cell--${size}`,
        `Bear-Table__cell--${align}`,
        className
      )}
    >
      {children}
    </Tag>
  );
});

TableCell.displayName = 'TableCell';

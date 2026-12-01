import { forwardRef } from 'react';
import { cn } from '@utils';
import type { TableRowProps } from './Table.types';
import { TABLE_ROOT_CLASS } from './Table.const';

export const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>((props, ref) => {
  const { testId, children, selected = false, className, ...rest } = props;
  return (
    <tr
      {...rest}
      ref={ref}
      data-testid={testId}
      aria-selected={selected || undefined}
      className={cn(
        `${TABLE_ROOT_CLASS}__row`,
        selected && `${TABLE_ROOT_CLASS}__row--selected`,
        className
      )}
    >
      {children}
    </tr>
  );
});

TableRow.displayName = 'TableRow';

import { forwardRef } from 'react';
import { cn } from '@utils';
import type { TableRowProps } from './Table.types';

export const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>((props, ref) => {
  const { testId, children, selected = false, className, ...rest } = props;
  return (
    <tr
      {...rest}
      ref={ref}
      data-testid={testId}
      aria-selected={selected || undefined}
      className={cn(
        'Bear-Table__row',
        selected && 'Bear-Table__row--selected',
        className
      )}
    >
      {children}
    </tr>
  );
});

TableRow.displayName = 'TableRow';

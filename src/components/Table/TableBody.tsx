import { forwardRef } from 'react';
import { cn } from '@utils';
import type { TableSectionProps } from './Table.types';
import { TABLE_ROOT_CLASS } from './Table.const';

export const TableBody = forwardRef<HTMLTableSectionElement, TableSectionProps>((props, ref) => {
  const { testId, children, className, ...rest } = props;
  return (
    <tbody {...rest} ref={ref} data-testid={testId} className={cn(`${TABLE_ROOT_CLASS}__body`, className)}>
      {children}
    </tbody>
  );
});

TableBody.displayName = 'TableBody';

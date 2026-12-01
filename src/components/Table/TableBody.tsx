import { forwardRef } from 'react';
import { cn } from '@utils';
import type { TableSectionProps } from './Table.types';

export const TableBody = forwardRef<HTMLTableSectionElement, TableSectionProps>((props, ref) => {
  const { testId, children, className, ...rest } = props;
  return (
    <tbody {...rest} ref={ref} data-testid={testId} className={cn('Bear-Table__body', className)}>
      {children}
    </tbody>
  );
});

TableBody.displayName = 'TableBody';

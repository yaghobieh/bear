import { forwardRef } from 'react';
import { cn } from '@utils';
import type { TableSectionProps } from './Table.types';

export const TableHead = forwardRef<HTMLTableSectionElement, TableSectionProps>((props, ref) => {
  const { testId, children, className, ...rest } = props;
  return (
    <thead
      {...rest}
      ref={ref}
      data-testid={testId}
      className={cn('Bear-Table__head', className)}
    >
      {children}
    </thead>
  );
});

TableHead.displayName = 'TableHead';

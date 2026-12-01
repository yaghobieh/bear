import { forwardRef } from 'react';
import { cn, resolveBearId, useBearId } from '@utils';
import type { TableProps } from './Table.types';
import {
  COMPONENT_NAME_TABLE,
  TABLE_DEFAULT_SIZE,
} from './Table.const';
import { TableContext } from './Table.context';

export const Table = forwardRef<HTMLTableElement, TableProps>((props, ref) => {
  const {
    id,
    testId,
    children,
    size = TABLE_DEFAULT_SIZE,
    variant = 'default',
    hoverable = false,
    stickyHeader = false,
    caption,
    className,
    ...rest
  } = props;

  const generatedId = useBearId(COMPONENT_NAME_TABLE);

  return (
    <TableContext.Provider value={{ size }}>
      <table
        {...rest}
        ref={ref}
        id={resolveBearId(id, generatedId)}
        data-testid={testId}
        className={cn(
          'Bear-Table',
          variant !== 'default' && `Bear-Table--${variant}`,
          hoverable && 'Bear-Table--hoverable',
          stickyHeader && 'Bear-Table--sticky',
          className
        )}
      >
        {caption && <caption className="Bear-Table__caption">{caption}</caption>}
        {children}
      </table>
    </TableContext.Provider>
  );
});

Table.displayName = 'Table';

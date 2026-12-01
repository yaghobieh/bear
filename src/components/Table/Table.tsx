import { forwardRef } from 'react';
import { cn, resolveBearId, useBearId } from '@utils';
import type { TableProps } from './Table.types';
import {
  COMPONENT_NAME_TABLE,
  TABLE_DEFAULT_SIZE,
  TABLE_ROOT_CLASS,
  TABLE_VARIANT_CLASSES,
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
          TABLE_ROOT_CLASS,
          TABLE_VARIANT_CLASSES[variant],
          hoverable && `${TABLE_ROOT_CLASS}--hoverable`,
          stickyHeader && `${TABLE_ROOT_CLASS}--sticky`,
          className
        )}
      >
        {caption && <caption className={`${TABLE_ROOT_CLASS}__caption`}>{caption}</caption>}
        {children}
      </table>
    </TableContext.Provider>
  );
});

Table.displayName = 'Table';

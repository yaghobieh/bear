import { createContext, useContext } from 'react';
import type { TableContextValue } from './Table.types';
import { TABLE_DEFAULT_SIZE } from './Table.const';

export const TableContext = createContext<TableContextValue>({ size: TABLE_DEFAULT_SIZE });

export const useTableContext = (): TableContextValue => useContext(TableContext);

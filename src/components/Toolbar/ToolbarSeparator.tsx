import type { FC } from 'react';
import { cn } from '@utils';
import type { ToolbarSeparatorProps } from './Toolbar.types';
import { Box } from '../Box';

export const ToolbarSeparator: FC<ToolbarSeparatorProps> = ({ testId, className }) => (
  <Box role="separator" data-testid={testId} className={cn('Bear-Toolbar__separator', className)} />
);

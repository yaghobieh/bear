import type { FC } from 'react';
import { cn } from '@utils';
import type { ToolbarSeparatorProps } from './Toolbar.types';
import { TOOLBAR_ROOT_CLASS } from './Toolbar.const';
import { Box } from '../Box';

export const ToolbarSeparator: FC<ToolbarSeparatorProps> = ({ testId, className }) => (
  <Box
    role="separator"
    data-testid={testId}
    className={cn(
      `${TOOLBAR_ROOT_CLASS}__separator`,
      className
    )}
  />
);

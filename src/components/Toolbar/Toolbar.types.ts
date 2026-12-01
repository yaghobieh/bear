import type { HTMLAttributes, ReactNode } from 'react';

export type ToolbarOrientation = 'horizontal' | 'vertical';
export type ToolbarVariant = 'default' | 'filled' | 'outline';

export interface ToolbarProps extends HTMLAttributes<HTMLDivElement> {
  id?: string;
  testId?: string;
  children: ReactNode;
  orientation?: ToolbarOrientation;
  variant?: ToolbarVariant;
  /** Accessible name for the toolbar. */
  'aria-label'?: string;
}

export interface ToolbarSeparatorProps {
  testId?: string;
  className?: string;
}

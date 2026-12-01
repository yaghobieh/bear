import type { HTMLAttributes, ReactNode } from 'react';

export type SplitterOrientation = 'horizontal' | 'vertical';

export interface SplitterPanelProps {
  testId?: string;
  children?: ReactNode;
  /** Starting size in percent. Panels without one share the rest equally. */
  defaultSize?: number;
  /** Smallest size in percent. */
  minSize?: number;
  /** Largest size in percent. */
  maxSize?: number;
  className?: string;
}

export interface SplitterProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onResize'> {
  id?: string;
  testId?: string;
  children: ReactNode;
  orientation?: SplitterOrientation;
  /** Called while dragging with each panel size in percent. */
  onResize?: (sizes: number[]) => void;
  /** Called once when a drag ends. */
  onResizeEnd?: (sizes: number[]) => void;
  /** Label for the drag handles. */
  handleLabel?: string;
}

export interface SplitterHandleProps {
  testId?: string;
  orientation: SplitterOrientation;
  label: string;
  value: number;
  min: number;
  max: number;
  onPointerDown: (event: React.PointerEvent<HTMLDivElement>) => void;
  onNudge: (deltaPercent: number) => void;
  onSnap: (edge: 'min' | 'max') => void;
}

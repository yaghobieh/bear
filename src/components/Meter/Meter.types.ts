import type { HTMLAttributes, ReactNode } from 'react';

export type MeterSize = 'sm' | 'md' | 'lg';
export type MeterStatus = 'optimum' | 'warning' | 'danger';

export interface MeterProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  id?: string;
  testId?: string;
  value: number;
  min?: number;
  max?: number;
  /** Values at or below this are in the low range. */
  low?: number;
  /** Values at or above this are in the high range. */
  high?: number;
  /** The ideal value. Decides whether low or high is the good end. */
  optimum?: number;
  label?: ReactNode;
  showValue?: boolean;
  formatValue?: (value: number, percent: number) => string;
  size?: MeterSize;
}

export type MeterRange = 'low' | 'mid' | 'high';

export interface MeterStatusInput {
  value: number;
  min: number;
  max: number;
  low?: number;
  high?: number;
  optimum?: number;
}

import type { LabelHTMLAttributes, ReactNode } from 'react';

export type LabelSize = 'sm' | 'md' | 'lg';

export interface LabelTranslations {
  required?: string;
}

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  id?: string;
  testId?: string;
  children: ReactNode;
  required?: boolean;
  disabled?: boolean;
  size?: LabelSize;
  /** Replaces the default asterisk. */
  requiredIndicator?: ReactNode;
  translations?: LabelTranslations;
}

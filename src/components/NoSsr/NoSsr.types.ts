import type { ReactNode } from 'react';

export interface NoSsrProps {
  testId?: string;
  children?: ReactNode;
  /** Rendered on the server and during hydration. */
  fallback?: ReactNode;
  /** Wait one extra frame after mount before showing children. */
  defer?: boolean;
}

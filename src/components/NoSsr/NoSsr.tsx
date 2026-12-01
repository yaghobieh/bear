import { useEffect, useState, type FC, type ReactElement } from 'react';
import type { NoSsrProps } from './NoSsr.types';

/** Renders children only on the client, after hydration. */
export const NoSsr: FC<NoSsrProps> = (props) => {
  const { children, fallback = null, defer = false } = props;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!defer) {
      setMounted(true);
      return undefined;
    }
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, [defer]);

  return (mounted ? children : fallback) as ReactElement;
};

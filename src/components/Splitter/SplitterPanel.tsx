import type { FC, ReactElement } from 'react';
import type { SplitterPanelProps } from './Splitter.types';

/** Describes one pane. `Splitter` reads its props and renders the pane itself. */
export const SplitterPanel: FC<SplitterPanelProps> = ({ children }) => children as ReactElement;

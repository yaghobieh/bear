import { ONE, ZERO } from '@const';
import { SPLITTER_DEFAULT_MAX, SPLITTER_DEFAULT_MIN, SPLITTER_TOTAL_PERCENT } from './Splitter.const';
import type { SplitterPanelProps } from './Splitter.types';

export const getInitialSizes = (panels: SplitterPanelProps[]): number[] => {
  const fixedTotal = panels.reduce((sum, panel) => sum + (panel.defaultSize ?? ZERO), ZERO);
  const flexibleCount = panels.filter((panel) => panel.defaultSize === undefined).length;
  const share = flexibleCount > ZERO ? Math.max(ZERO, SPLITTER_TOTAL_PERCENT - fixedTotal) / flexibleCount : ZERO;
  return panels.map((panel) => panel.defaultSize ?? share);
};

/** Move the edge between panel `index` and the next one by `delta` percent, honouring both panels' limits. */
export const resizePair = (
  sizes: number[],
  panels: SplitterPanelProps[],
  index: number,
  delta: number
): number[] => {
  const nextIndex = index + ONE;
  const sizeBefore = sizes[index];
  const pairTotal = sizeBefore + sizes[nextIndex];
  const lower = Math.max(
    panels[index].minSize ?? SPLITTER_DEFAULT_MIN,
    pairTotal - (panels[nextIndex].maxSize ?? SPLITTER_DEFAULT_MAX)
  );
  const upper = Math.min(
    panels[index].maxSize ?? SPLITTER_DEFAULT_MAX,
    pairTotal - (panels[nextIndex].minSize ?? SPLITTER_DEFAULT_MIN)
  );
  const nextSize = Math.min(upper, Math.max(lower, sizeBefore + delta));
  const result = [...sizes];
  result[index] = nextSize;
  result[nextIndex] = pairTotal - nextSize;
  return result;
};

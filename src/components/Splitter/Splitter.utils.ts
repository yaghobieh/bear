import { SPLITTER_DEFAULT_MAX, SPLITTER_DEFAULT_MIN, SPLITTER_TOTAL_PERCENT } from './Splitter.const';
import type { SplitterPanelProps } from './Splitter.types';

export const getInitialSizes = (panels: SplitterPanelProps[]): number[] => {
  const fixed = panels.reduce((sum, panel) => sum + (panel.defaultSize ?? 0), 0);
  const flexible = panels.filter((panel) => panel.defaultSize === undefined).length;
  const share = flexible > 0 ? Math.max(0, SPLITTER_TOTAL_PERCENT - fixed) / flexible : 0;
  return panels.map((panel) => panel.defaultSize ?? share);
};

/** Move the edge between panel `index` and the next one by `delta` percent, honouring both panels' limits. */
export const resizePair = (
  sizes: number[],
  panels: SplitterPanelProps[],
  index: number,
  delta: number
): number[] => {
  const before = sizes[index];
  const after = sizes[index + 1];
  const pair = before + after;
  const lower = Math.max(
    panels[index].minSize ?? SPLITTER_DEFAULT_MIN,
    pair - (panels[index + 1].maxSize ?? SPLITTER_DEFAULT_MAX)
  );
  const upper = Math.min(
    panels[index].maxSize ?? SPLITTER_DEFAULT_MAX,
    pair - (panels[index + 1].minSize ?? SPLITTER_DEFAULT_MIN)
  );
  const next = Math.min(upper, Math.max(lower, before + delta));
  const result = [...sizes];
  result[index] = next;
  result[index + 1] = pair - next;
  return result;
};

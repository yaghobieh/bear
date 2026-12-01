import type { TreemapNode } from './Chart.types';

export interface TreemapRect {
  node: TreemapNode;
  index: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Slice-and-dice layout that alternates split direction; values are sorted descending. */
export const layoutTreemap = (
  data: TreemapNode[],
  width: number,
  height: number
): TreemapRect[] => {
  const items = data
    .map((node, index) => ({ node, index }))
    .filter((item) => item.node.value > 0)
    .sort((a, b) => b.node.value - a.node.value);
  const result: TreemapRect[] = [];

  const place = (list: typeof items, x: number, y: number, w: number, h: number) => {
    if (list.length === 0) {
      return;
    }
    if (list.length === 1) {
      result.push({ ...list[0], x, y, width: w, height: h });
      return;
    }
    const total = list.reduce((sum, item) => sum + item.node.value, 0);
    let acc = 0;
    let split = 1;
    for (let i = 0; i < list.length - 1; i += 1) {
      acc += list[i].node.value;
      split = i + 1;
      if (acc >= total / 2) {
        break;
      }
    }
    const first = list.slice(0, split);
    const rest = list.slice(split);
    const firstTotal = first.reduce((sum, item) => sum + item.node.value, 0);
    const ratio = firstTotal / total;
    if (w >= h) {
      place(first, x, y, w * ratio, h);
      place(rest, x + w * ratio, y, w * (1 - ratio), h);
    } else {
      place(first, x, y, w, h * ratio);
      place(rest, x, y + h * ratio, w, h * (1 - ratio));
    }
  };

  place(items, 0, 0, width, height);
  return result;
};

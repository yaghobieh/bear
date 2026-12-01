import { ONE, TWO, ZERO } from '@const';
import type { TreemapArea, TreemapItem, TreemapNode, TreemapRect } from './Chart.types';

const sumValues = (items: TreemapItem[]): number => items.reduce((sum, item) => sum + item.node.value, ZERO);

/** Index at which the sorted list splits so the first group holds about half the total value. */
const findSplitIndex = (items: TreemapItem[], total: number): number => {
  let accumulated = ZERO;
  let splitIndex = ONE;
  for (let index = ZERO; index < items.length - ONE; index += ONE) {
    accumulated += items[index].node.value;
    splitIndex = index + ONE;
    if (accumulated >= total / TWO) {
      break;
    }
  }
  return splitIndex;
};

/** Slice-and-dice layout that alternates split direction; values are sorted descending. */
export const layoutTreemap = (data: TreemapNode[], width: number, height: number): TreemapRect[] => {
  const items = data
    .map((node, index) => ({ node, index }))
    .filter((item) => item.node.value > ZERO)
    .sort((first, second) => second.node.value - first.node.value);
  const result: TreemapRect[] = [];

  const place = (list: TreemapItem[], area: TreemapArea) => {
    if (list.length === ZERO) {
      return;
    }
    if (list.length === ONE) {
      result.push({ ...list[ZERO], ...area });
      return;
    }
    const total = sumValues(list);
    const splitIndex = findSplitIndex(list, total);
    const head = list.slice(ZERO, splitIndex);
    const tail = list.slice(splitIndex);
    const ratio = sumValues(head) / total;
    if (area.width >= area.height) {
      const headWidth = area.width * ratio;
      place(head, { ...area, width: headWidth });
      place(tail, { ...area, x: area.x + headWidth, width: area.width - headWidth });
      return;
    }
    const headHeight = area.height * ratio;
    place(head, { ...area, height: headHeight });
    place(tail, { ...area, y: area.y + headHeight, height: area.height - headHeight });
  };

  place(items, { x: ZERO, y: ZERO, width, height });
  return result;
};

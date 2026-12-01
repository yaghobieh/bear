import { ONE, ZERO } from '@const';
import type { CountVisibleInput } from './OverflowList.types';

/** How many items fit in the row, leaving room for the overflow trigger when some are hidden. */
export const countVisibleItems = ({
  itemWidths,
  overflowWidth,
  containerWidth,
  gap,
  minVisible,
}: CountVisibleInput): number => {
  const total = itemWidths.length;
  const fitWithin = (limit: number): number => {
    let used = ZERO;
    let count = ZERO;
    for (const width of itemWidths) {
      const next = used + (count > ZERO ? gap : ZERO) + width;
      if (next > limit) {
        break;
      }
      used = next;
      count += ONE;
    }
    return count;
  };

  if (fitWithin(containerWidth) >= total) {
    return total;
  }
  const withTrigger = fitWithin(containerWidth - overflowWidth - gap);
  return Math.max(minVisible, Math.min(withTrigger, total));
};

interface CountVisibleInput {
  itemWidths: number[];
  overflowWidth: number;
  containerWidth: number;
  gap: number;
  minVisible: number;
}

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
    let used = 0;
    let count = 0;
    for (const width of itemWidths) {
      const next = used + (count > 0 ? gap : 0) + width;
      if (next > limit) {
        break;
      }
      used = next;
      count += 1;
    }
    return count;
  };

  const allFit = fitWithin(containerWidth);
  if (allFit >= total) {
    return total;
  }
  const withTrigger = fitWithin(containerWidth - overflowWidth - gap);
  return Math.max(minVisible, Math.min(withTrigger, total));
};

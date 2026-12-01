import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactElement } from 'react';
import { NEGATIVE_ONE, ZERO } from '@const';
import { cn, resolveBearId, useBearId } from '@utils';
import type { OverflowListProps } from './OverflowList.types';
import {
  COMPONENT_NAME_OVERFLOW_LIST,
  OVERFLOW_LIST_DEFAULT_GAP,
} from './OverflowList.const';
import { countVisibleItems } from './OverflowList.utils';
import { Box } from '../Box';

export const OverflowList = <T,>(props: OverflowListProps<T>): ReactElement => {
  const {
    id,
    testId,
    items,
    renderItem,
    renderOverflow,
    minVisible = ZERO,
    gap = OVERFLOW_LIST_DEFAULT_GAP,
    className,
    ...rest
  } = props;

  const generatedId = useBearId(COMPONENT_NAME_OVERFLOW_LIST);
  const rowRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);
  const [visibleCount, setVisibleCount] = useState(items.length);

  useLayoutEffect(() => {
    const row = rowRef.current;
    const measure = measureRef.current;
    if (!row || !measure) {
      return undefined;
    }
    const recompute = () => {
      const nodes = Array.from(measure.children) as HTMLElement[];
      const overflowNode = nodes[nodes.length + NEGATIVE_ONE];
      const itemWidths = nodes.slice(ZERO, NEGATIVE_ONE).map((node) => node.offsetWidth);
      setVisibleCount(
        countVisibleItems({
          itemWidths,
          overflowWidth: overflowNode ? overflowNode.offsetWidth : ZERO,
          containerWidth: row.clientWidth,
          gap,
          minVisible,
        })
      );
    };
    recompute();
    const observer = new ResizeObserver(recompute);
    observer.observe(row);
    return () => observer.disconnect();
  }, [items, gap, minVisible]);

  const hidden = items.slice(visibleCount);

  const gapStyle = { '--bear-overflow-gap': `${gap}px` } as CSSProperties;

  return (
    <Box
      {...rest}
      id={resolveBearId(id, generatedId)}
      data-testid={testId}
      style={gapStyle}
      className={cn('Bear-OverflowList', className)}
    >
      <Box ref={rowRef} className="Bear-OverflowList__row">
        {items.slice(ZERO, visibleCount).map((item, index) => (
          <Box key={index} className="Bear-OverflowList__item">
            {renderItem(item, index)}
          </Box>
        ))}
        {hidden.length > ZERO && <Box className="Bear-OverflowList__overflow">{renderOverflow(hidden)}</Box>}
      </Box>
      <Box ref={measureRef} aria-hidden="true" className="Bear-OverflowList__measure">
        {items.map((item, index) => (
          <Box key={index} className="Bear-OverflowList__item">{renderItem(item, index)}</Box>
        ))}
        <Box className="Bear-OverflowList__overflow">{renderOverflow(items)}</Box>
      </Box>
    </Box>
  );
};

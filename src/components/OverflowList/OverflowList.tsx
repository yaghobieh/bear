import { useLayoutEffect, useRef, useState, type ReactElement } from 'react';
import { cn, resolveBearId, useBearId } from '@utils';
import type { OverflowListProps } from './OverflowList.types';
import {
  COMPONENT_NAME_OVERFLOW_LIST,
  OVERFLOW_LIST_DEFAULT_GAP,
  OVERFLOW_LIST_DEFAULT_MIN_VISIBLE,
  OVERFLOW_LIST_ROOT_CLASS,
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
    minVisible = OVERFLOW_LIST_DEFAULT_MIN_VISIBLE,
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
      const overflowNode = nodes[nodes.length - 1];
      const itemWidths = nodes.slice(0, -1).map((node) => node.offsetWidth);
      setVisibleCount(
        countVisibleItems({
          itemWidths,
          overflowWidth: overflowNode ? overflowNode.offsetWidth : 0,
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

  return (
    <Box
      {...rest}
      id={resolveBearId(id, generatedId)}
      data-testid={testId}
      className={cn(OVERFLOW_LIST_ROOT_CLASS, 'bear-relative bear-w-full', className)}
    >
      <Box
        ref={rowRef}
        className={`${OVERFLOW_LIST_ROOT_CLASS}__row bear-flex bear-items-center bear-overflow-hidden bear-whitespace-nowrap`}
        style={{ gap }}
      >
        {items.slice(0, visibleCount).map((item, index) => (
          <Box key={index} className={`${OVERFLOW_LIST_ROOT_CLASS}__item bear-shrink-0`}>
            {renderItem(item, index)}
          </Box>
        ))}
        {hidden.length > 0 && (
          <Box className={`${OVERFLOW_LIST_ROOT_CLASS}__overflow bear-shrink-0`}>{renderOverflow(hidden)}</Box>
        )}
      </Box>
      <Box
        ref={measureRef}
        aria-hidden="true"
        className="bear-absolute bear-left-0 bear-top-0 bear-flex bear-invisible bear-pointer-events-none bear-h-0 bear-overflow-hidden bear-whitespace-nowrap"
        style={{ gap }}
      >
        {items.map((item, index) => (
          <Box key={index} className="bear-shrink-0">{renderItem(item, index)}</Box>
        ))}
        <Box className="bear-shrink-0">{renderOverflow(items)}</Box>
      </Box>
    </Box>
  );
};

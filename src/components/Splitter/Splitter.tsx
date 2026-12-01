import {
  Children,
  Fragment,
  forwardRef,
  isValidElement,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactElement,
} from 'react';
import { NEGATIVE_ONE } from '@const';
import { cn, resolveBearId, useBearId } from '@utils';
import type { SplitterPanelProps, SplitterProps } from './Splitter.types';
import {
  COMPONENT_NAME_SPLITTER,
  SPLITTER_DEFAULT_HANDLE_LABEL,
  SPLITTER_DEFAULT_MAX,
  SPLITTER_DEFAULT_MIN,
  SPLITTER_TOTAL_PERCENT,
} from './Splitter.const';
import { getInitialSizes, resizePair } from './Splitter.utils';
import { SplitterHandle } from './components/SplitterHandle';
import { Box } from '../Box';

export const Splitter = forwardRef<HTMLDivElement, SplitterProps>((props, ref) => {
  const {
    id,
    testId,
    children,
    orientation = 'horizontal',
    onResize,
    onResizeEnd,
    handleLabel = SPLITTER_DEFAULT_HANDLE_LABEL,
    className,
    ...rest
  } = props;

  const generatedId = useBearId(COMPONENT_NAME_SPLITTER);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isHorizontal = orientation === 'horizontal';

  const elements = Children.toArray(children).filter(isValidElement) as ReactElement<SplitterPanelProps>[];
  const panels = elements.map((element) => element.props);
  const [sizes, setSizes] = useState(() => getInitialSizes(panels));
  const activeSizes = sizes.length === panels.length ? sizes : getInitialSizes(panels);

  const commit = (next: number[], final: boolean) => {
    setSizes(next);
    onResize?.(next);
    if (final) {
      onResizeEnd?.(next);
    }
  };

  const startDrag = (index: number) => (event: ReactPointerEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    if (!container) {
      return;
    }
    event.preventDefault();
    const rect = container.getBoundingClientRect();
    const total = isHorizontal ? rect.width : rect.height;
    const origin = isHorizontal ? event.clientX : event.clientY;
    const startSizes = activeSizes;
    let latest = startSizes;

    const move = (moveEvent: PointerEvent) => {
      const point = isHorizontal ? moveEvent.clientX : moveEvent.clientY;
      const delta = ((point - origin) / total) * SPLITTER_TOTAL_PERCENT;
      latest = resizePair(startSizes, panels, index, delta);
      commit(latest, false);
    };
    const end = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      onResizeEnd?.(latest);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
  };

  const nudge = (index: number) => (delta: number) => commit(resizePair(activeSizes, panels, index, delta), true);
  const snap = (index: number) => (edge: 'min' | 'max') =>
    commit(
      resizePair(activeSizes, panels, index, edge === 'min' ? NEGATIVE_ONE * SPLITTER_TOTAL_PERCENT : SPLITTER_TOTAL_PERCENT),
      true
    );

  return (
    <Box
      {...rest}
      ref={(node) => {
        containerRef.current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      }}
      id={resolveBearId(id, generatedId)}
      data-testid={testId}
      className={cn('Bear-Splitter', `Bear-Splitter--${orientation}`, className)}
    >
      {elements.map((element, index) => (
        <Fragment key={element.key ?? index}>
          <Box
            data-testid={element.props.testId}
            className={cn('Bear-Splitter__panel', element.props.className)}
            style={{ '--bear-splitter-size': activeSizes[index] } as CSSProperties}
          >
            {element}
          </Box>
          {index < elements.length + NEGATIVE_ONE && (
            <SplitterHandle
              orientation={orientation}
              label={handleLabel}
              value={activeSizes[index]}
              min={element.props.minSize ?? SPLITTER_DEFAULT_MIN}
              max={element.props.maxSize ?? SPLITTER_DEFAULT_MAX}
              onPointerDown={startDrag(index)}
              onNudge={nudge(index)}
              onSnap={snap(index)}
            />
          )}
        </Fragment>
      ))}
    </Box>
  );
});

Splitter.displayName = 'Splitter';

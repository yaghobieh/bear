import { cn, resolveBearId, useBearId } from '@utils';
import { Box } from '../Box';
import type { ScatterChartProps } from './Chart.types';
import { CHART, SCATTER } from './Chart.const';
import { getChartColor } from './Chart.utils';

const scale = (value: number, min: number, max: number): number => {
  const span = max - min || 1;
  const inner = SCATTER.VIEWBOX - SCATTER.PADDING * 2;
  return SCATTER.PADDING + ((value - min) / span) * inner;
};

export const ScatterChart = (props: ScatterChartProps) => {
  const {
    series,
    height = CHART.DEFAULT_HEIGHT,
    showGrid = true,
    showAxes = true,
    ariaLabel,
    onPointClick,
    className,
    id,
    testId,
    ...rest
  } = props;

  const generatedId = useBearId('ScatterChart');
  const domId = resolveBearId(id, generatedId);
  const all = series.flatMap((item) => item.points);
  const xs = all.map((point) => point.x);
  const ys = all.map((point) => point.y);
  const minX = Math.min(...xs, 0);
  const maxX = Math.max(...xs, 1);
  const minY = Math.min(...ys, 0);
  const maxY = Math.max(...ys, 1);
  const maxSize = Math.max(...all.map((point) => point.size ?? 0), 0);
  const left = SCATTER.PADDING;
  const right = SCATTER.VIEWBOX - SCATTER.PADDING;
  const bottom = SCATTER.VIEWBOX - SCATTER.PADDING;

  return (
    <Box
      id={domId}
      data-testid={testId}
      className={cn('Bear-Chart Bear-Chart--scatter bear-w-full', className)}
      style={{ height }}
      {...rest}
    >
      <svg
        viewBox={`0 0 ${SCATTER.VIEWBOX} ${SCATTER.VIEWBOX}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={ariaLabel}
        className="bear-w-full bear-h-full"
      >
        {showGrid &&
          Array.from({ length: SCATTER.GRID_LINES + 1 }, (_, i) => {
            const position = SCATTER.PADDING + (i / SCATTER.GRID_LINES) * (SCATTER.VIEWBOX - SCATTER.PADDING * 2);
            return (
              <g key={i} stroke="var(--bear-border-default)" strokeWidth={0.2}>
                <line x1={left} x2={right} y1={position} y2={position} />
                <line y1={left} y2={bottom} x1={position} x2={position} />
              </g>
            );
          })}
        {showAxes && (
          <g stroke="var(--bear-text-muted)" strokeWidth={0.4}>
            <line x1={left} x2={right} y1={bottom} y2={bottom} />
            <line x1={left} x2={left} y1={left} y2={bottom} />
          </g>
        )}
        {series.map((item, seriesIndex) =>
          item.points.map((point, pointIndex) => {
            const radius =
              maxSize > 0 && point.size
                ? SCATTER.BASE_RADIUS + (point.size / maxSize) * (SCATTER.MAX_BUBBLE_RADIUS - SCATTER.BASE_RADIUS)
                : SCATTER.BASE_RADIUS;
            return (
              <circle
                key={`${item.id}-${pointIndex}`}
                cx={scale(point.x, minX, maxX)}
                cy={SCATTER.VIEWBOX - scale(point.y, minY, maxY)}
                r={radius}
                fill={getChartColor(seriesIndex, point.color || item.color)}
                fillOpacity={0.75}
                className={onPointClick ? 'bear-cursor-pointer' : undefined}
                onClick={onPointClick ? () => onPointClick(point, item.id) : undefined}
              >
                <title>{point.label ?? `${item.label}: ${point.x}, ${point.y}`}</title>
              </circle>
            );
          })
        )}
      </svg>
    </Box>
  );
};

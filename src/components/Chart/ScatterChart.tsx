import type { CSSProperties } from 'react';
import { ONE, TWO, ZERO } from '@const';
import { cn, resolveBearId, useBearId } from '@utils';
import { Box } from '../Box';
import type { ScatterChartProps } from './Chart.types';
import { CHART, SCATTER } from './Chart.const';
import { getChartColor } from './Chart.utils';

const scale = (value: number, min: number, max: number): number => {
  const span = max - min || ONE;
  const inner = SCATTER.VIEWBOX - SCATTER.PADDING * TWO;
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
    style,
    ...rest
  } = props;

  const generatedId = useBearId('ScatterChart');
  const domId = resolveBearId(id, generatedId);
  const all = series.flatMap((item) => item.points);
  const xs = all.map((point) => point.x);
  const ys = all.map((point) => point.y);
  const minX = Math.min(...xs, ZERO);
  const maxX = Math.max(...xs, ONE);
  const minY = Math.min(...ys, ZERO);
  const maxY = Math.max(...ys, ONE);
  const maxSize = Math.max(...all.map((point) => point.size ?? ZERO), ZERO);
  const rootStyle = { ...style, '--bear-chart-height': `${height}px` } as CSSProperties;
  const left = SCATTER.PADDING;
  const right = SCATTER.VIEWBOX - SCATTER.PADDING;
  const bottom = SCATTER.VIEWBOX - SCATTER.PADDING;

  return (
    <Box
      {...rest}
      id={domId}
      data-testid={testId}
      style={rootStyle}
      className={cn('Bear-Chart', 'Bear-Chart--scatter', className)}
    >
      <svg
        viewBox={`${ZERO} ${ZERO} ${SCATTER.VIEWBOX} ${SCATTER.VIEWBOX}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={ariaLabel}
        className="Bear-Chart__scatter-svg"
      >
        {showGrid &&
          Array.from({ length: SCATTER.GRID_LINES + ONE }, (_, lineIndex) => {
            const position = SCATTER.PADDING + (lineIndex / SCATTER.GRID_LINES) * (SCATTER.VIEWBOX - SCATTER.PADDING * TWO);
            return (
              <g key={lineIndex} stroke="var(--bear-border-default)" strokeWidth={SCATTER.GRID_STROKE}>
                <line x1={left} x2={right} y1={position} y2={position} />
                <line y1={left} y2={bottom} x1={position} x2={position} />
              </g>
            );
          })}
        {showAxes && (
          <g stroke="var(--bear-text-muted)" strokeWidth={SCATTER.AXIS_STROKE}>
            <line x1={left} x2={right} y1={bottom} y2={bottom} />
            <line x1={left} x2={left} y1={left} y2={bottom} />
          </g>
        )}
        {series.map((item, seriesIndex) =>
          item.points.map((point, pointIndex) => {
            const radius =
              maxSize > ZERO && point.size
                ? SCATTER.BASE_RADIUS + (point.size / maxSize) * (SCATTER.MAX_BUBBLE_RADIUS - SCATTER.BASE_RADIUS)
                : SCATTER.BASE_RADIUS;
            return (
              <circle
                key={`${item.id}-${pointIndex}`}
                cx={scale(point.x, minX, maxX)}
                cy={SCATTER.VIEWBOX - scale(point.y, minY, maxY)}
                r={radius}
                fill={getChartColor(seriesIndex, point.color || item.color)}
                fillOpacity={SCATTER.POINT_OPACITY}
                className={onPointClick ? 'Bear-Chart__scatter-point--clickable' : undefined}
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

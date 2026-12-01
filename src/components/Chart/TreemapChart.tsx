import { cn, resolveBearId, useBearId } from '@utils';
import { Box } from '../Box';
import type { TreemapChartProps } from './Chart.types';
import { CHART, TREEMAP } from './Chart.const';
import { getChartColor } from './Chart.utils';
import { layoutTreemap } from './Chart.treemap';

export const TreemapChart = (props: TreemapChartProps) => {
  const {
    data,
    height = CHART.DEFAULT_HEIGHT,
    showLabels = true,
    showValues = true,
    ariaLabel,
    onNodeClick,
    className,
    id,
    testId,
    ...rest
  } = props;

  const generatedId = useBearId('TreemapChart');
  const domId = resolveBearId(id, generatedId);
  const rects = layoutTreemap(data, CHART.VIEWBOX, CHART.VIEWBOX);

  return (
    <Box
      id={domId}
      data-testid={testId}
      role="img"
      aria-label={ariaLabel}
      className={cn('Bear-Chart Bear-Chart--treemap bear-relative bear-w-full', className)}
      style={{ height }}
      {...rest}
    >
      {rects.map((rect) => {
        const showText = showLabels && rect.width * rect.height > TREEMAP.MIN_LABEL_AREA;
        return (
          <Box
            key={`${rect.node.label}-${rect.index}`}
            title={`${rect.node.label}: ${rect.node.value}`}
            onClick={onNodeClick ? () => onNodeClick(rect.node, rect.index) : undefined}
            className={cn(
              'Bear-Chart__treemap-cell',
              onNodeClick && 'Bear-Chart__treemap-cell--clickable'
            )}
            style={{
              left: `${rect.x}%`,
              top: `${rect.y}%`,
              width: `calc(${rect.width}% - ${TREEMAP.GAP}%)`,
              height: `calc(${rect.height}% - ${TREEMAP.GAP}%)`,
              background: getChartColor(rect.index, rect.node.color),
            }}
          >
            {showText && (
              <>
                <Box className="Bear-Chart__treemap-label">{rect.node.label}</Box>
                {showValues && <Box className="Bear-Chart__treemap-value">{rect.node.value}</Box>}
              </>
            )}
          </Box>
        );
      })}
    </Box>
  );
};

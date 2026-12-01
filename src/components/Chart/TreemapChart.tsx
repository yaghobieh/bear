import type { CSSProperties } from 'react';
import { cn, resolveBearId, useBearId } from '@utils';
import { Box } from '../Box';
import type { TreemapChartProps } from './Chart.types';
import { CHART, TREEMAP } from './Chart.const';
import { getChartColor } from './Chart.utils';
import { layoutTreemap } from './Chart.treemap';
import { TreemapCellText } from './TreemapCellText';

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
    style,
    ...rest
  } = props;

  const generatedId = useBearId('TreemapChart');
  const domId = resolveBearId(id, generatedId);
  const rects = layoutTreemap(data, CHART.VIEWBOX, CHART.VIEWBOX);
  const rootStyle = { ...style, '--bear-chart-height': `${height}px` } as CSSProperties;

  return (
    <Box
      {...rest}
      id={domId}
      data-testid={testId}
      role="img"
      aria-label={ariaLabel}
      style={rootStyle}
      className={cn('Bear-Chart', 'Bear-Chart--treemap', className)}
    >
      {rects.map((rect) => {
        const cellStyle = {
          '--bear-treemap-x': `${rect.x}%`,
          '--bear-treemap-y': `${rect.y}%`,
          '--bear-treemap-width': `${rect.width}%`,
          '--bear-treemap-height': `${rect.height}%`,
          '--bear-treemap-color': getChartColor(rect.index, rect.node.color),
        } as CSSProperties;
        return (
          <Box
            key={`${rect.node.label}-${rect.index}`}
            title={`${rect.node.label}: ${rect.node.value}`}
            onClick={onNodeClick ? () => onNodeClick(rect.node, rect.index) : undefined}
            style={cellStyle}
            className={cn('Bear-Chart__treemap-cell', onNodeClick && 'Bear-Chart__treemap-cell--clickable')}
          >
            <TreemapCellText
              node={rect.node}
              visible={showLabels && rect.width * rect.height > TREEMAP.MIN_LABEL_AREA}
              showValue={showValues}
            />
          </Box>
        );
      })}
    </Box>
  );
};

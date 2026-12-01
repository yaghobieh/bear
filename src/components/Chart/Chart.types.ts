import type { HTMLAttributes, ReactNode } from 'react';

export type ChartType = 'bar' | 'line' | 'area' | 'pie' | 'donut' | 'radar' | 'funnel' | 'stacked';

export type PieView = 'full' | 'half' | 'rose';

export type ChartLegendPosition = 'right' | 'bottom' | 'none';

export type ChartMotion = 'grow' | 'fade' | 'scale' | 'none';

export interface LineScaleBounds {
  min: number;
  max: number;
}

export interface ChartSeries {
  id: string;
  label: string;
  color?: string;
  values: number[];
}

export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
  stacks?: number[];
}

export interface ChartProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  series?: ChartSeries[];
  testId?: string;
  type?: ChartType;
  data: ChartDataPoint[];
  height?: number;
  showLabels?: boolean;
  showValues?: boolean;
  animated?: boolean;
  motion?: ChartMotion;
  color?: string;
  showGrid?: boolean;
  pieView?: PieView;
  explodeIndex?: number;
  legendPosition?: ChartLegendPosition;
  stepped?: boolean;
  stacked?: boolean;
}

export interface BarChartProps extends Omit<ChartProps, 'type'> {
  orientation?: 'vertical' | 'horizontal';
  barRadius?: number;
  barGap?: number;
}

export interface LineChartProps extends Omit<ChartProps, 'type'> {
  fill?: boolean;
  strokeWidth?: number;
  showDots?: boolean;
  smooth?: boolean;
}

export interface PieChartProps extends Omit<ChartProps, 'type'> {
  innerRadius?: number;
  startAngle?: number;
  padAngle?: number;
  onSliceClick?: (item: ChartDataPoint, index: number) => void;
  onSliceHover?: (item: ChartDataPoint | null, index: number | null) => void;
  showSliceTooltip?: boolean;
  sliceTooltipTitle?: (item: ChartDataPoint, index: number) => ReactNode;
  sliceTooltipDescription?: (item: ChartDataPoint, index: number) => ReactNode;
  sliceTooltipContent?: (item: ChartDataPoint, index: number) => ReactNode;
}

export type RadarChartProps = Omit<ChartProps, 'type'>;

export type FunnelChartProps = Omit<ChartProps, 'type'>;

export interface ScatterPoint {
  x: number;
  y: number;
  label?: string;
  /** Relative bubble size; defaults to a uniform dot. */
  size?: number;
  color?: string;
}

export interface ScatterSeries {
  id: string;
  label: string;
  color?: string;
  points: ScatterPoint[];
}

export interface ScatterChartProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  testId?: string;
  series: ScatterSeries[];
  height?: number;
  showGrid?: boolean;
  showAxes?: boolean;
  /** Accessible description of the chart. */
  ariaLabel?: string;
  onPointClick?: (point: ScatterPoint, seriesId: string) => void;
}

export interface TreemapNode {
  label: string;
  value: number;
  color?: string;
}

export interface TreemapChartProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  testId?: string;
  data: TreemapNode[];
  height?: number;
  showLabels?: boolean;
  showValues?: boolean;
  ariaLabel?: string;
  onNodeClick?: (node: TreemapNode, index: number) => void;
}

export interface TreemapRect {
  node: TreemapNode;
  index: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TreemapItem {
  node: TreemapNode;
  index: number;
}

export interface TreemapArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TreemapCellTextProps {
  node: TreemapNode;
  visible: boolean;
  showValue: boolean;
}

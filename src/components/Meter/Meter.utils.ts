import { clamp } from '@utils';
import { METER_PERCENT_FACTOR } from './Meter.const';
import type { MeterStatus } from './Meter.types';

export const getMeterPercent = (value: number, min: number, max: number): number => {
  if (max <= min) {
    return 0;
  }
  return clamp(((value - min) / (max - min)) * METER_PERCENT_FACTOR, 0, METER_PERCENT_FACTOR);
};

interface MeterStatusInput {
  value: number;
  min: number;
  max: number;
  low?: number;
  high?: number;
  optimum?: number;
}

/** Follows the HTML meter element: the optimum value picks which range is good. */
export const getMeterStatus = ({ value, min, max, low, high, optimum }: MeterStatusInput): MeterStatus => {
  const lowEdge = low ?? min;
  const highEdge = high ?? max;
  const best = optimum ?? (min + max) / 2;
  const region = value < lowEdge ? 'low' : value > highEdge ? 'high' : 'mid';
  const bestRegion = best < lowEdge ? 'low' : best > highEdge ? 'high' : 'mid';
  if (region === bestRegion) {
    return 'optimum';
  }
  return region === 'mid' || bestRegion === 'mid' ? 'warning' : 'danger';
};

import { clamp } from '@utils';
import { TWO, ZERO } from '@const';
import { METER_PERCENT_FACTOR } from './Meter.const';
import type { MeterRange, MeterStatus, MeterStatusInput } from './Meter.types';

export const getMeterPercent = (value: number, min: number, max: number): number => {
  if (max <= min) {
    return ZERO;
  }
  return clamp(((value - min) / (max - min)) * METER_PERCENT_FACTOR, ZERO, METER_PERCENT_FACTOR);
};

const getRange = (value: number, lowEdge: number, highEdge: number): MeterRange => {
  if (value < lowEdge) {
    return 'low';
  }
  return value > highEdge ? 'high' : 'mid';
};

/** Follows the HTML meter element: the optimum value picks which range is good. */
export const getMeterStatus = ({ value, min, max, low, high, optimum }: MeterStatusInput): MeterStatus => {
  const lowEdge = low ?? min;
  const highEdge = high ?? max;
  const region = getRange(value, lowEdge, highEdge);
  const bestRegion = getRange(optimum ?? (min + max) / TWO, lowEdge, highEdge);
  if (region === bestRegion) {
    return 'optimum';
  }
  return region === 'mid' || bestRegion === 'mid' ? 'warning' : 'danger';
};

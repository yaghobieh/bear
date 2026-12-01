import type { MeterSize, MeterStatus } from './Meter.types';

export const COMPONENT_NAME_METER = 'Meter';
export const METER_ROOT_CLASS = 'Bear-Meter';
export const METER_DEFAULT_MIN = 0;
export const METER_DEFAULT_MAX = 100;
export const METER_PERCENT_FACTOR = 100;

export const METER_SIZE_CLASSES: Record<MeterSize, string> = {
  sm: 'Bear-Meter__track--sm',
  md: 'Bear-Meter__track--md',
  lg: 'Bear-Meter__track--lg',
};

export const METER_STATUS_CLASSES: Record<MeterStatus, string> = {
  optimum: 'Bear-Meter__bar--optimum',
  warning: 'Bear-Meter__bar--warning',
  danger: 'Bear-Meter__bar--danger',
};

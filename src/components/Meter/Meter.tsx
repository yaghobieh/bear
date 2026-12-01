import { forwardRef } from 'react';
import { cn, resolveBearId, useBearId } from '@utils';
import { Box } from '../Box';
import type { MeterProps } from './Meter.types';
import {
  COMPONENT_NAME_METER,
  METER_DEFAULT_MAX,
  METER_DEFAULT_MIN,
  METER_ROOT_CLASS,
  METER_SIZE_CLASSES,
  METER_STATUS_CLASSES,
} from './Meter.const';
import { getMeterPercent, getMeterStatus } from './Meter.utils';

export const Meter = forwardRef<HTMLDivElement, MeterProps>((props, ref) => {
  const {
    id,
    testId,
    value,
    min = METER_DEFAULT_MIN,
    max = METER_DEFAULT_MAX,
    low,
    high,
    optimum,
    label,
    showValue = false,
    formatValue,
    size = 'md',
    className,
    ...rest
  } = props;

  const generatedId = useBearId(COMPONENT_NAME_METER);
  const domId = resolveBearId(id, generatedId);
  const percent = getMeterPercent(value, min, max);
  const status = getMeterStatus({ value, min, max, low, high, optimum });
  const valueText = formatValue ? formatValue(value, percent) : `${Math.round(percent)}%`;

  return (
    <Box
      {...rest}
      ref={ref}
      id={domId}
      data-testid={testId}
      className={cn(METER_ROOT_CLASS, `${METER_ROOT_CLASS}--${status}`, className)}
    >
      {(label || showValue) && (
        <Box className={`${METER_ROOT_CLASS}__header`}>
          {label && <Box as="span" id={`${domId}-label`}>{label}</Box>}
          {showValue && <Box as="span" className={`${METER_ROOT_CLASS}__value`}>{valueText}</Box>}
        </Box>
      )}
      <Box
        role="meter"
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuetext={valueText}
        aria-labelledby={label ? `${domId}-label` : undefined}
        className={cn(
          `${METER_ROOT_CLASS}__track`,
          METER_SIZE_CLASSES[size]
        )}
      >
        <Box
          className={cn(`${METER_ROOT_CLASS}__bar`, METER_STATUS_CLASSES[status])}
          style={{ width: `${percent}%` }}
        />
      </Box>
    </Box>
  );
});

Meter.displayName = 'Meter';

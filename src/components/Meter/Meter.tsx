import { forwardRef, type CSSProperties } from 'react';
import { cn, resolveBearId, useBearId } from '@utils';
import { Box } from '../Box';
import type { MeterProps } from './Meter.types';
import { COMPONENT_NAME_METER, METER_DEFAULT_MAX, METER_DEFAULT_MIN } from './Meter.const';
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
      className={cn('Bear-Meter', `Bear-Meter--${status}`, className)}
    >
      {(label || showValue) && (
        <Box className="Bear-Meter__header">
          {label && <Box as="span" id={`${domId}-label`}>{label}</Box>}
          {showValue && <Box as="span" className="Bear-Meter__value">{valueText}</Box>}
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
          'Bear-Meter__track',
          `Bear-Meter__track--${size}`
        )}
      >
        <Box
          className="Bear-Meter__bar"
          style={{ '--bear-meter-percent': `${percent}%` } as CSSProperties}
        />
      </Box>
    </Box>
  );
});

Meter.displayName = 'Meter';

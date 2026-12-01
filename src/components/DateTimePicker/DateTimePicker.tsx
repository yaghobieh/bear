import { forwardRef } from 'react';
import { cn, resolveBearId, useBearId } from '@utils';
import { DatePicker } from '../DatePicker';
import { TimePicker } from '../TimePicker';
import type { DateTimePickerProps } from './DateTimePicker.types';
import {
  COMPONENT_NAME_DATE_TIME_PICKER,
  DATE_TIME_PICKER_DEFAULT_DATE_PLACEHOLDER,
  DATE_TIME_PICKER_DEFAULT_MINUTE_STEP,
  DATE_TIME_PICKER_DEFAULT_TIME_PLACEHOLDER,
  DATE_TIME_PICKER_ROOT_CLASS,
} from './DateTimePicker.const';
import { combineDateAndTime, formatTime24 } from './DateTimePicker.utils';
import { Box } from '../Box';

export const DateTimePicker = forwardRef<HTMLDivElement, DateTimePickerProps>((props, ref) => {
  const {
    id,
    testId,
    value,
    onChange,
    label,
    error,
    helperText,
    disabled,
    minDate,
    maxDate,
    size,
    variant,
    minuteStep = DATE_TIME_PICKER_DEFAULT_MINUTE_STEP,
    className,
    datePlaceholder = DATE_TIME_PICKER_DEFAULT_DATE_PLACEHOLDER,
    timePlaceholder = DATE_TIME_PICKER_DEFAULT_TIME_PLACEHOLDER,
    dateProps,
    timeProps,
  } = props;

  const generatedId = useBearId(COMPONENT_NAME_DATE_TIME_PICKER);
  const domId = resolveBearId(id, generatedId);
  const timeValue = value ? formatTime24(value) : null;

  return (
    <Box
      ref={ref}
      id={domId}
      data-testid={testId}
      className={cn(DATE_TIME_PICKER_ROOT_CLASS, className)}
    >
      {label && <Box as="span" className={`${DATE_TIME_PICKER_ROOT_CLASS}__label`}>{label}</Box>}
      <Box className={`${DATE_TIME_PICKER_ROOT_CLASS}__fields`}>
        <DatePicker
          {...dateProps}
          testId={testId ? `${testId}-date` : undefined}
          value={value ?? null}
          onChange={(date) => onChange?.(date ? combineDateAndTime(date, timeValue) : null)}
          placeholder={datePlaceholder}
          minDate={minDate}
          maxDate={maxDate}
          disabled={disabled}
          size={size}
          variant={variant}
        />
        <TimePicker
          {...timeProps}
          testId={testId ? `${testId}-time` : undefined}
          format="24h"
          value={timeValue}
          onChange={(time) => {
            if (value) {
              onChange?.(combineDateAndTime(value, time));
            }
          }}
          placeholder={timePlaceholder}
          minuteStep={minuteStep}
          disabled={disabled || !value}
          size={size}
          variant={variant}
        />
      </Box>
      {error ? (
        <Box as="span" className={`${DATE_TIME_PICKER_ROOT_CLASS}__error`}>{error}</Box>
      ) : (
        helperText && <Box as="span" className={`${DATE_TIME_PICKER_ROOT_CLASS}__helper`}>{helperText}</Box>
      )}
    </Box>
  );
});

DateTimePicker.displayName = 'DateTimePicker';

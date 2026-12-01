import { forwardRef, useState } from 'react';
import { cn, resolveBearId, useBearId } from '@utils';
import type { MonthPickerProps } from './MonthPicker.types';
import {
  COMPONENT_NAME_MONTH_PICKER,
  MONTH_PICKER_DEFAULT_LOCALE,
  MONTH_PICKER_DEFAULT_TRANSLATIONS,
  MONTH_PICKER_MONTHS,
  MONTH_PICKER_ROOT_CLASS,
} from './MonthPicker.const';
import { Box } from '../Box';

export const MonthPicker = forwardRef<HTMLDivElement, MonthPickerProps>((props, ref) => {
  const {
    id,
    testId,
    value,
    onChange,
    minDate,
    maxDate,
    locale = MONTH_PICKER_DEFAULT_LOCALE,
    disabled = false,
    className,
    translations,
  } = props;

  const generatedId = useBearId(COMPONENT_NAME_MONTH_PICKER);
  const labels = { ...MONTH_PICKER_DEFAULT_TRANSLATIONS, ...translations };
  const [year, setYear] = useState(() => (value ?? new Date()).getFullYear());

  const monthNames = Array.from({ length: MONTH_PICKER_MONTHS }, (_, month) =>
    new Intl.DateTimeFormat(locale, { month: 'short' }).format(new Date(2000, month, 1))
  );

  const isOutOfRange = (month: number): boolean => {
    const start = new Date(year, month, 1);
    const end = new Date(year, month + 1, 0);
    return Boolean((minDate && end < minDate) || (maxDate && start > maxDate));
  };

  return (
    <Box
      ref={ref}
      id={resolveBearId(id, generatedId)}
      data-testid={testId}
      className={cn(
        MONTH_PICKER_ROOT_CLASS,
        disabled && `${MONTH_PICKER_ROOT_CLASS}--disabled`,
        className
      )}
    >
      <Box className={`${MONTH_PICKER_ROOT_CLASS}__header`}>
        <button type="button" aria-label={labels.previousYear} className={`${MONTH_PICKER_ROOT_CLASS}__nav`} onClick={() => setYear(year - 1)}>
          &lsaquo;
        </button>
        <Box as="span" className={`${MONTH_PICKER_ROOT_CLASS}__title`} aria-live="polite">
          {year}
        </Box>
        <button type="button" aria-label={labels.nextYear} className={`${MONTH_PICKER_ROOT_CLASS}__nav`} onClick={() => setYear(year + 1)}>
          &rsaquo;
        </button>
      </Box>
      <Box role="grid" className={`${MONTH_PICKER_ROOT_CLASS}__grid`}>
        {monthNames.map((name, month) => {
          const selected = Boolean(value && value.getFullYear() === year && value.getMonth() === month);
          const blocked = isOutOfRange(month);
          return (
            <button
              key={name}
              type="button"
              role="gridcell"
              aria-selected={selected}
              disabled={blocked}
              onClick={() => onChange?.(new Date(year, month, 1))}
              className={cn(
                `${MONTH_PICKER_ROOT_CLASS}__month`,
                selected && `${MONTH_PICKER_ROOT_CLASS}__month--selected`
              )}
            >
              {name}
            </button>
          );
        })}
      </Box>
    </Box>
  );
});

MonthPicker.displayName = 'MonthPicker';

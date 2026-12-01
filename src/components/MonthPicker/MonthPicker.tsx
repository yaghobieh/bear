import { forwardRef, useState } from 'react';
import { MONTHS_IN_YEAR, NEGATIVE_ONE, ONE, ZERO } from '@const';
import { cn, resolveBearId, useBearId } from '@utils';
import type { MonthPickerProps } from './MonthPicker.types';
import {
  COMPONENT_NAME_MONTH_PICKER,
  MONTH_PICKER_DEFAULT_LOCALE,
  MONTH_PICKER_DEFAULT_TRANSLATIONS,
} from './MonthPicker.const';
import { Box } from '../Box';
import { Typography } from '../Typography';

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

  const monthNames = Array.from({ length: MONTHS_IN_YEAR }, (_, month) =>
    new Intl.DateTimeFormat(locale, { month: 'short' }).format(new Date(2000, month, ONE))
  );

  const isOutOfRange = (month: number): boolean => {
    const start = new Date(year, month, ONE);
    const end = new Date(year, month + ONE, ZERO);
    return Boolean((minDate && end < minDate) || (maxDate && start > maxDate));
  };

  return (
    <Box
      ref={ref}
      id={resolveBearId(id, generatedId)}
      data-testid={testId}
      className={cn('Bear-MonthPicker', disabled && 'Bear-MonthPicker--disabled', className)}
    >
      <Box className="Bear-MonthPicker__header">
        <button type="button" aria-label={labels.previousYear} className="Bear-MonthPicker__nav" onClick={() => setYear(year + NEGATIVE_ONE)}>
          &lsaquo;
        </button>
        <Typography component="span" className="Bear-MonthPicker__title" aria-live="polite">
          {year}
        </Typography>
        <button type="button" aria-label={labels.nextYear} className="Bear-MonthPicker__nav" onClick={() => setYear(year + ONE)}>
          &rsaquo;
        </button>
      </Box>
      <Box role="grid" className="Bear-MonthPicker__grid">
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
              onClick={() => onChange?.(new Date(year, month, ONE))}
              className={cn('Bear-MonthPicker__month', selected && 'Bear-MonthPicker__month--selected')}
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

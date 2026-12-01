import { forwardRef, useState } from 'react';
import { NEGATIVE_ONE, ONE } from '@const';
import { cn, resolveBearId, useBearId } from '@utils';
import type { WeekPickerProps } from './WeekPicker.types';
import {
  COMPONENT_NAME_WEEK_PICKER,
  WEEK_PICKER_DEFAULT_LOCALE,
  WEEK_PICKER_DEFAULT_TRANSLATIONS,
} from './WeekPicker.const';
import { getWeeksOfMonth, isSameDay } from './WeekPicker.utils';
import { Box } from '../Box';
import { Typography } from '../Typography';

export const WeekPicker = forwardRef<HTMLDivElement, WeekPickerProps>((props, ref) => {
  const {
    id,
    testId,
    value,
    onChange,
    firstDayOfWeek = ONE,
    locale = WEEK_PICKER_DEFAULT_LOCALE,
    disabled = false,
    className,
    translations,
  } = props;

  const generatedId = useBearId(COMPONENT_NAME_WEEK_PICKER);
  const labels = { ...WEEK_PICKER_DEFAULT_TRANSLATIONS, ...translations };
  const [cursor, setCursor] = useState(() => {
    const base = value?.start ?? new Date();
    return new Date(base.getFullYear(), base.getMonth(), ONE);
  });

  const weeks = getWeeksOfMonth(cursor.getFullYear(), cursor.getMonth(), firstDayOfWeek);
  const title = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(cursor);
  const shortDate = new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric' });
  const shiftMonth = (delta: number) => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + delta, ONE));

  return (
    <Box
      ref={ref}
      id={resolveBearId(id, generatedId)}
      data-testid={testId}
      className={cn('Bear-WeekPicker', disabled && 'Bear-WeekPicker--disabled', className)}
    >
      <Box className="Bear-WeekPicker__header">
        <button type="button" aria-label={labels.previousMonth} className="Bear-WeekPicker__nav" onClick={() => shiftMonth(NEGATIVE_ONE)}>
          &lsaquo;
        </button>
        <Typography component="span" className="Bear-WeekPicker__title" aria-live="polite">
          {title}
        </Typography>
        <button type="button" aria-label={labels.nextMonth} className="Bear-WeekPicker__nav" onClick={() => shiftMonth(ONE)}>
          &rsaquo;
        </button>
      </Box>
      <Box role="listbox" aria-label={labels.week} className="Bear-WeekPicker__list">
        {weeks.map((week) => {
          const selected = Boolean(value && isSameDay(value.start, week.start));
          return (
            <button
              key={week.start.toISOString()}
              type="button"
              role="option"
              aria-selected={selected}
              onClick={() => onChange?.(week)}
              className={cn('Bear-WeekPicker__week', selected && 'Bear-WeekPicker__week--selected')}
            >
              {shortDate.format(week.start)} - {shortDate.format(week.end)}
            </button>
          );
        })}
      </Box>
    </Box>
  );
});

WeekPicker.displayName = 'WeekPicker';

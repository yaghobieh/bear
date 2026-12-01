import { forwardRef, useState } from 'react';
import { cn, resolveBearId, useBearId } from '@utils';
import type { WeekPickerProps } from './WeekPicker.types';
import {
  COMPONENT_NAME_WEEK_PICKER,
  WEEK_PICKER_DEFAULT_FIRST_DAY,
  WEEK_PICKER_DEFAULT_LOCALE,
  WEEK_PICKER_DEFAULT_TRANSLATIONS,
  WEEK_PICKER_ROOT_CLASS,
} from './WeekPicker.const';
import { getWeeksOfMonth, isSameDay } from './WeekPicker.utils';
import { Box } from '../Box';

export const WeekPicker = forwardRef<HTMLDivElement, WeekPickerProps>((props, ref) => {
  const {
    id,
    testId,
    value,
    onChange,
    firstDayOfWeek = WEEK_PICKER_DEFAULT_FIRST_DAY,
    locale = WEEK_PICKER_DEFAULT_LOCALE,
    disabled = false,
    className,
    translations,
  } = props;

  const generatedId = useBearId(COMPONENT_NAME_WEEK_PICKER);
  const labels = { ...WEEK_PICKER_DEFAULT_TRANSLATIONS, ...translations };
  const [cursor, setCursor] = useState(() => {
    const base = value?.start ?? new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  const weeks = getWeeksOfMonth(cursor.getFullYear(), cursor.getMonth(), firstDayOfWeek);
  const title = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(cursor);
  const short = new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric' });
  const shift = (delta: number) => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + delta, 1));

  return (
    <Box
      ref={ref}
      id={resolveBearId(id, generatedId)}
      data-testid={testId}
      className={cn(
        WEEK_PICKER_ROOT_CLASS,
        disabled && `${WEEK_PICKER_ROOT_CLASS}--disabled`,
        className
      )}
    >
      <Box className={`${WEEK_PICKER_ROOT_CLASS}__header`}>
        <button type="button" aria-label={labels.previousMonth} className={`${WEEK_PICKER_ROOT_CLASS}__nav`} onClick={() => shift(-1)}>
          &lsaquo;
        </button>
        <Box as="span" className={`${WEEK_PICKER_ROOT_CLASS}__title`} aria-live="polite">
          {title}
        </Box>
        <button type="button" aria-label={labels.nextMonth} className={`${WEEK_PICKER_ROOT_CLASS}__nav`} onClick={() => shift(1)}>
          &rsaquo;
        </button>
      </Box>
      <Box role="listbox" aria-label={labels.week} className={`${WEEK_PICKER_ROOT_CLASS}__list`}>
        {weeks.map((week) => {
          const selected = Boolean(value && isSameDay(value.start, week.start));
          return (
            <button
              key={week.start.toISOString()}
              type="button"
              role="option"
              aria-selected={selected}
              onClick={() => onChange?.(week)}
              className={cn(
                `${WEEK_PICKER_ROOT_CLASS}__week`,
                selected && `${WEEK_PICKER_ROOT_CLASS}__week--selected`
              )}
            >
              {short.format(week.start)} - {short.format(week.end)}
            </button>
          );
        })}
      </Box>
    </Box>
  );
});

WeekPicker.displayName = 'WeekPicker';

import { DATE_PAD_CHAR, DATE_PAD_LENGTH, ONE, TWO } from '@const';
import { DATE_TIME_PICKER_TIME_PATTERN } from './DateTimePicker.const';
import type { TimeParts } from './DateTimePicker.types';

const padTimeUnit = (value: number): string => String(value).padStart(DATE_PAD_LENGTH, DATE_PAD_CHAR);

export const formatTime24 = (date: Date): string => `${padTimeUnit(date.getHours())}:${padTimeUnit(date.getMinutes())}`;

export const parseTime24 = (time: string): TimeParts | null => {
  const match = DATE_TIME_PICKER_TIME_PATTERN.exec(time.trim());
  if (!match) {
    return null;
  }
  return { hours: Number(match[ONE]), minutes: Number(match[TWO]) };
};

export const combineDateAndTime = (date: Date, time: string | null): Date => {
  const parsed = time ? parseTime24(time) : null;
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    parsed?.hours ?? date.getHours(),
    parsed?.minutes ?? date.getMinutes()
  );
};

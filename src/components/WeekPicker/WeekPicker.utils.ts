import { WEEK_PICKER_DAYS } from './WeekPicker.const';
import type { WeekRange } from './WeekPicker.types';

export const startOfWeek = (date: Date, firstDay: number): Date => {
  const diff = (date.getDay() - firstDay + WEEK_PICKER_DAYS) % WEEK_PICKER_DAYS;
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - diff);
};

export const getWeeksOfMonth = (year: number, month: number, firstDay: number): WeekRange[] => {
  const weeks: WeekRange[] = [];
  const last = new Date(year, month + 1, 0);
  let cursor = startOfWeek(new Date(year, month, 1), firstDay);
  while (cursor <= last) {
    const end = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + WEEK_PICKER_DAYS - 1);
    weeks.push({ start: cursor, end });
    cursor = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + WEEK_PICKER_DAYS);
  }
  return weeks;
};

export const isSameDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

import { DAYS_IN_WEEK, ONE, ZERO } from '@const';
import type { WeekRange } from './WeekPicker.types';

export const startOfWeek = (date: Date, firstDay: number): Date => {
  const offset = (date.getDay() - firstDay + DAYS_IN_WEEK) % DAYS_IN_WEEK;
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - offset);
};

export const getWeeksOfMonth = (year: number, month: number, firstDay: number): WeekRange[] => {
  const weeks: WeekRange[] = [];
  const lastDayOfMonth = new Date(year, month + ONE, ZERO);
  let cursor = startOfWeek(new Date(year, month, ONE), firstDay);
  while (cursor <= lastDayOfMonth) {
    const end = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + DAYS_IN_WEEK - ONE);
    weeks.push({ start: cursor, end });
    cursor = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + DAYS_IN_WEEK);
  }
  return weeks;
};

export const isSameDay = (first: Date, second: Date): boolean =>
  first.getFullYear() === second.getFullYear() &&
  first.getMonth() === second.getMonth() &&
  first.getDate() === second.getDate();

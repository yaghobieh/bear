import { DATE_TIME_PICKER_TIME_PAD } from './DateTimePicker.const';

const pad = (n: number): string => String(n).padStart(DATE_TIME_PICKER_TIME_PAD, '0');

export const formatTime24 = (date: Date): string => `${pad(date.getHours())}:${pad(date.getMinutes())}`;

export const parseTime24 = (time: string): { hours: number; minutes: number } | null => {
  const match = /^(\d{1,2}):(\d{2})/.exec(time.trim());
  if (!match) {
    return null;
  }
  return { hours: Number(match[1]), minutes: Number(match[2]) };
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

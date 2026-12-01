export interface WeekRange {
  start: Date;
  end: Date;
}

export interface WeekPickerTranslations {
  previousMonth?: string;
  nextMonth?: string;
  week?: string;
}

export interface WeekPickerProps {
  id?: string;
  testId?: string;
  value?: WeekRange | null;
  onChange?: (range: WeekRange) => void;
  /** 0 = Sunday, 1 = Monday. */
  firstDayOfWeek?: number;
  locale?: string;
  disabled?: boolean;
  className?: string;
  translations?: WeekPickerTranslations;
}

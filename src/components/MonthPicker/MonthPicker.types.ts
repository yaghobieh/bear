export interface MonthPickerTranslations {
  previousYear?: string;
  nextYear?: string;
}

export interface MonthPickerProps {
  id?: string;
  testId?: string;
  /** Selected month, normalised to the first day of that month. */
  value?: Date | null;
  onChange?: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  locale?: string;
  disabled?: boolean;
  className?: string;
  translations?: MonthPickerTranslations;
}

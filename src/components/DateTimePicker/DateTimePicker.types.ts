import type { DatePickerProps } from '../DatePicker/DatePicker.types';
import type { TimePickerProps } from '../TimePicker/TimePicker.types';

export interface DateTimePickerProps {
  id?: string;
  testId?: string;
  value?: Date | null;
  onChange?: (value: Date | null) => void;
  label?: string;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'filled' | 'outline';
  minuteStep?: number;
  className?: string;
  datePlaceholder?: string;
  timePlaceholder?: string;
  /** Extra props forwarded to the date field. */
  dateProps?: Partial<DatePickerProps>;
  /** Extra props forwarded to the time field. */
  timeProps?: Partial<TimePickerProps>;
}

export interface TimeParts {
  hours: number;
  minutes: number;
}

export interface DateTimePickerMessageProps {
  error?: string;
  helperText?: string;
}

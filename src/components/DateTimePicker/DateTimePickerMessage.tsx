import type { FC } from 'react';
import type { DateTimePickerMessageProps } from './DateTimePicker.types';
import { Typography } from '../Typography';

/** Shows the error when present, otherwise the helper text. */
export const DateTimePickerMessage: FC<DateTimePickerMessageProps> = ({ error, helperText }) => {
  const message = error ?? helperText;
  if (!message) {
    return null;
  }
  const modifier = error ? 'error' : 'helper';
  return (
    <Typography component="span" className={`Bear-DateTimePicker__${modifier}`}>
      {message}
    </Typography>
  );
};

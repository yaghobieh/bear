import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { BearProvider, DateTimePicker, Typography, Stack } from '@forgedevstack/bear';

const meta: Meta<typeof DateTimePicker> = {
  title: 'Components/DateTimePicker',
  component: DateTimePicker,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: { description: { component: "Date and time selection in one control, built on DatePicker and TimePicker. Wrap your tree in BearProvider so theme tokens apply." } },
  },
};

export default meta;

type Story = StoryObj<typeof DateTimePicker>;

const DateAndTimeDemo = () => {
  const [value, setValue] = useState<Date | null>(null);
  return (
    <BearProvider>
      <Stack spacing={2}>
        <DateTimePicker label="Meeting" value={value} onChange={setValue} />
        <Typography>{value ? value.toLocaleString() : 'Nothing selected'}</Typography>
      </Stack>
    </BearProvider>
  );
};

export const DateAndTime: Story = { render: () => <DateAndTimeDemo /> };

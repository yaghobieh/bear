import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { BearProvider, MonthPicker, Typography, Stack } from '@forgedevstack/bear';

const meta: Meta<typeof MonthPicker> = {
  title: 'Components/MonthPicker',
  component: MonthPicker,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: { description: { component: "Inline month and year picker. Wrap your tree in BearProvider so theme tokens apply." } },
  },
};

export default meta;

type Story = StoryObj<typeof MonthPicker>;

const SelectAMonthDemo = () => {
  const [month, setMonth] = useState<Date | null>(null);
  return (
    <BearProvider>
      <Stack spacing={2}>
        <MonthPicker value={month} onChange={setMonth} />
        <Typography>{month ? month.toDateString() : 'Nothing selected'}</Typography>
      </Stack>
    </BearProvider>
  );
};

export const SelectAMonth: Story = { render: () => <SelectAMonthDemo /> };

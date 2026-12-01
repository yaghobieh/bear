import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { BearProvider, WeekPicker, Typography, Stack } from '@forgedevstack/bear';

const meta: Meta<typeof WeekPicker> = {
  title: 'Components/WeekPicker',
  component: WeekPicker,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: { description: { component: "Inline picker that selects a full week. Wrap your tree in BearProvider so theme tokens apply." } },
  },
};

export default meta;

type Story = StoryObj<typeof WeekPicker>;

const SelectAWeekDemo = () => {
  const [week, setWeek] = useState<{ start: Date; end: Date } | null>(null);
  return (
    <BearProvider>
      <Stack spacing={2}>
        <WeekPicker value={week} onChange={setWeek} />
        <Typography>{week ? week.start.toDateString() + ' - ' + week.end.toDateString() : 'Nothing selected'}</Typography>
      </Stack>
    </BearProvider>
  );
};

export const SelectAWeek: Story = { render: () => <SelectAWeekDemo /> };

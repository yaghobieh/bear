import type { Meta, StoryObj } from '@storybook/react';
import { BearProvider, Meter, Stack } from '@forgedevstack/bear';

const meta: Meta<typeof Meter> = {
  title: 'Components/Meter',
  component: Meter,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: { description: { component: "Scalar gauge with low, high and optimum ranges, like the HTML meter element. Wrap your tree in BearProvider so theme tokens apply." } },
  },
};

export default meta;

type Story = StoryObj<typeof Meter>;

const RangesDemo = () => {
  return (
    <BearProvider>
      <Stack spacing={3}>
        <Meter label="Disk usage" value={30} low={50} high={80} optimum={10} showValue />
        <Meter label="Warning" value={65} low={50} high={80} optimum={10} showValue />
        <Meter label="Critical" value={92} low={50} high={80} optimum={10} showValue />
      </Stack>
    </BearProvider>
  );
};

export const Ranges: Story = { render: () => <RangesDemo /> };

import type { Meta, StoryObj } from '@storybook/react';
import { BearProvider, Stack, Typography, Divider } from '@forgedevstack/bear';

const meta: Meta<typeof Stack> = {
  title: 'Components/Stack',
  component: Stack,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: { description: { component: "One-dimensional flex layout with consistent spacing and optional dividers between children. Wrap your tree in BearProvider so theme tokens apply." } },
  },
};

export default meta;

type Story = StoryObj<typeof Stack>;

const HorizontalStackDemo = () => {
  return (
    <BearProvider>
      <Stack direction="row" spacing={3} align="center">
        <Typography>One</Typography>
        <Typography>Two</Typography>
        <Typography>Three</Typography>
      </Stack>
    </BearProvider>
  );
};

export const HorizontalStack: Story = { render: () => <HorizontalStackDemo /> };

const WithDividersDemo = () => {
  return (
    <BearProvider>
      <Stack spacing={2} divider={<Divider />}>
        <Typography>First</Typography>
        <Typography>Second</Typography>
        <Typography>Third</Typography>
      </Stack>
    </BearProvider>
  );
};

export const WithDividers: Story = { render: () => <WithDividersDemo /> };

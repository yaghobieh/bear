import type { Meta, StoryObj } from '@storybook/react';
import { BearProvider, Label, Input, Stack } from '@forgedevstack/bear';

const meta: Meta<typeof Label> = {
  title: 'Components/Label',
  component: Label,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: { description: { component: "Accessible form label with a required indicator and disabled styling. Wrap your tree in BearProvider so theme tokens apply." } },
  },
};

export default meta;

type Story = StoryObj<typeof Label>;

const RequiredFieldDemo = () => {
  return (
    <BearProvider>
      <Stack spacing={1}>
        <Label htmlFor="label-email" required>Email</Label>
        <Input id="label-email" placeholder="you@bear.dev" />
      </Stack>
    </BearProvider>
  );
};

export const RequiredField: Story = { render: () => <RequiredFieldDemo /> };

const SizesDemo = () => {
  return (
    <BearProvider>
      <Stack spacing={1}>
        <Label size="sm">Small</Label>
        <Label size="md">Medium</Label>
        <Label size="lg">Large</Label>
      </Stack>
    </BearProvider>
  );
};

export const Sizes: Story = { render: () => <SizesDemo /> };

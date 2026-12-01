import type { Meta, StoryObj } from '@storybook/react';
import { BearProvider, NoSsr, Typography } from '@forgedevstack/bear';

const meta: Meta<typeof NoSsr> = {
  title: 'Components/NoSsr',
  component: NoSsr,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: { description: { component: "Renders children only on the client, with an optional fallback for the server and hydration. Wrap your tree in BearProvider so theme tokens apply." } },
  },
};

export default meta;

type Story = StoryObj<typeof NoSsr>;

const ClientOnlyDemo = () => {
  return (
    <BearProvider>
      <NoSsr fallback={<Typography>Loading...</Typography>}>
        <Typography>Rendered on the client</Typography>
      </NoSsr>
    </BearProvider>
  );
};

export const ClientOnly: Story = { render: () => <ClientOnlyDemo /> };

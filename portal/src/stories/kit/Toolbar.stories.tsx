import type { Meta, StoryObj } from '@storybook/react';
import { BearProvider, Toolbar, ToolbarSeparator, Button } from '@forgedevstack/bear';

const meta: Meta<typeof Toolbar> = {
  title: 'Components/Toolbar',
  component: Toolbar,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: { description: { component: "Grouped controls with roving arrow-key navigation (role toolbar). Wrap your tree in BearProvider so theme tokens apply." } },
  },
};

export default meta;

type Story = StoryObj<typeof Toolbar>;

const HorizontalToolbarDemo = () => {
  return (
    <BearProvider>
      <Toolbar aria-label="Formatting">
        <Button size="sm">Bold</Button>
        <Button size="sm">Italic</Button>
        <ToolbarSeparator />
        <Button size="sm">Link</Button>
      </Toolbar>
    </BearProvider>
  );
};

export const HorizontalToolbar: Story = { render: () => <HorizontalToolbarDemo /> };

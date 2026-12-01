import type { Meta, StoryObj } from '@storybook/react';
import { BearProvider, Splitter, SplitterPanel, Typography } from '@forgedevstack/bear';

const meta: Meta<typeof Splitter> = {
  title: 'Components/Splitter',
  component: Splitter,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: { description: { component: "Resizable panels with drag handles and keyboard resizing. Wrap your tree in BearProvider so theme tokens apply." } },
  },
};

export default meta;

type Story = StoryObj<typeof Splitter>;

const TwoPanelsDemo = () => {
  return (
    <BearProvider>
      <div style={{ height: 180, border: '1px solid var(--bear-border-default)' }}>
        <Splitter>
          <SplitterPanel defaultSize={30} minSize={15}><Typography>Sidebar</Typography></SplitterPanel>
          <SplitterPanel><Typography>Content</Typography></SplitterPanel>
        </Splitter>
      </div>
    </BearProvider>
  );
};

export const TwoPanels: Story = { render: () => <TwoPanelsDemo /> };

const VerticalDemo = () => {
  return (
    <BearProvider>
      <div style={{ height: 220, border: '1px solid var(--bear-border-default)' }}>
        <Splitter orientation="vertical">
          <SplitterPanel defaultSize={60}><Typography>Top</Typography></SplitterPanel>
          <SplitterPanel><Typography>Bottom</Typography></SplitterPanel>
        </Splitter>
      </div>
    </BearProvider>
  );
};

export const Vertical: Story = { render: () => <VerticalDemo /> };

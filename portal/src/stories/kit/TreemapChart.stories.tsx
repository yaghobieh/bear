import type { Meta, StoryObj } from '@storybook/react';
import { BearProvider, TreemapChart } from '@forgedevstack/bear';

const meta: Meta<typeof TreemapChart> = {
  title: 'Components/TreemapChart',
  component: TreemapChart,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: { description: { component: "Proportional rectangles for part-to-whole data. Wrap your tree in BearProvider so theme tokens apply." } },
  },
};

export default meta;

type Story = StoryObj<typeof TreemapChart>;

const StorageByTypeDemo = () => {
  return (
    <BearProvider>
      <TreemapChart
        height={220}
        ariaLabel="Storage by type"
        data={[
          { label: 'Images', value: 40 },
          { label: 'Video', value: 30 },
          { label: 'Docs', value: 15 },
          { label: 'Audio', value: 10 },
          { label: 'Other', value: 5 },
        ]}
      />
    </BearProvider>
  );
};

export const StorageByType: Story = { render: () => <StorageByTypeDemo /> };

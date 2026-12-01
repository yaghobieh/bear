import type { Meta, StoryObj } from '@storybook/react';
import { BearProvider, ScatterChart } from '@forgedevstack/bear';

const meta: Meta<typeof ScatterChart> = {
  title: 'Components/ScatterChart',
  component: ScatterChart,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: { description: { component: "SVG scatter and bubble chart with multiple series. Wrap your tree in BearProvider so theme tokens apply." } },
  },
};

export default meta;

type Story = StoryObj<typeof ScatterChart>;

const TwoSeriesDemo = () => {
  return (
    <BearProvider>
      <ScatterChart
        height={220}
        ariaLabel="Latency versus requests"
        series={[
          { id: 'a', label: 'API', points: [{ x: 1, y: 3, size: 4 }, { x: 2, y: 5, size: 8 }, { x: 4, y: 4, size: 2 }, { x: 6, y: 8, size: 6 }] },
          { id: 'b', label: 'Web', points: [{ x: 1, y: 6 }, { x: 3, y: 2 }, { x: 5, y: 7 }, { x: 7, y: 3 }] },
        ]}
      />
    </BearProvider>
  );
};

export const TwoSeries: Story = { render: () => <TwoSeriesDemo /> };

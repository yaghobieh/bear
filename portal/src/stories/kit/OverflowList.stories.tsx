import type { Meta, StoryObj } from '@storybook/react';
import { BearProvider, OverflowList, Chip } from '@forgedevstack/bear';

const meta: Meta<typeof OverflowList> = {
  title: 'Components/OverflowList',
  component: OverflowList,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: { description: { component: "Shows as many items as fit and hands the rest to an overflow renderer. Wrap your tree in BearProvider so theme tokens apply." } },
  },
};

export default meta;

type Story = StoryObj<typeof OverflowList>;

const ChipsThatFitDemo = () => {
  return (
    <BearProvider>
      <div style={{ width: 280 }}>
        <OverflowList
          items={['React', 'Vue', 'Svelte', 'Solid', 'Angular', 'Qwik']}
          renderItem={(item) => <Chip>{item}</Chip>}
          renderOverflow={(hidden) => <Chip>+{hidden.length}</Chip>}
        />
      </div>
    </BearProvider>
  );
};

export const ChipsThatFit: Story = { render: () => <ChipsThatFitDemo /> };

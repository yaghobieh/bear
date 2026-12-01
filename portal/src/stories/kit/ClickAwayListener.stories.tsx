import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { BearProvider, ClickAwayListener, Typography } from '@forgedevstack/bear';

const meta: Meta<typeof ClickAwayListener> = {
  title: 'Components/ClickAwayListener',
  component: ClickAwayListener,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: { description: { component: "Detects clicks and taps outside its single child. Wrap your tree in BearProvider so theme tokens apply." } },
  },
};

export default meta;

type Story = StoryObj<typeof ClickAwayListener>;

const OutsideClickDemo = () => {
  const [away, setAway] = useState(false);
  return (
    <BearProvider>
      <ClickAwayListener onClickAway={() => setAway(true)}>
        <div style={{ padding: 16, border: '1px solid var(--bear-border-default)', borderRadius: 8 }}>
          <Typography>{away ? 'You clicked away' : 'Click outside this box'}</Typography>
        </div>
      </ClickAwayListener>
    </BearProvider>
  );
};

export const OutsideClick: Story = { render: () => <OutsideClickDemo /> };

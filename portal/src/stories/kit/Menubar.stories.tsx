import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { BearProvider, Menubar, Typography, Stack } from '@forgedevstack/bear';

const meta: Meta<typeof Menubar> = {
  title: 'Components/Menubar',
  component: Menubar,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: { description: { component: "Desktop-style menu bar with dropdown menus and full keyboard support. Wrap your tree in BearProvider so theme tokens apply." } },
  },
};

export default meta;

type Story = StoryObj<typeof Menubar>;

const FileAndEditMenusDemo = () => {
  const [last, setLast] = useState('none');
  return (
    <BearProvider>
      <Stack spacing={2}>
        <Menubar
          menus={[
            { id: 'file', label: 'File', items: [
              { id: 'new', label: 'New', shortcut: 'Ctrl+N' },
              { id: 'open', label: 'Open', shortcut: 'Ctrl+O' },
              { id: 'sep', label: '', separator: true },
              { id: 'exit', label: 'Exit' },
            ] },
            { id: 'edit', label: 'Edit', items: [
              { id: 'undo', label: 'Undo' },
              { id: 'redo', label: 'Redo', disabled: true },
            ] },
          ]}
          onSelect={(menu, item) => setLast(menu + ':' + item)}
        />
        <Typography>Last selected: {last}</Typography>
      </Stack>
    </BearProvider>
  );
};

export const FileAndEditMenus: Story = { render: () => <FileAndEditMenusDemo /> };

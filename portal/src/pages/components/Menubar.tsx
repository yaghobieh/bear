import { FC, useState } from 'react';
import { Menubar, Typography, Stack } from '@forgedevstack/bear';
import { CodeBlock } from '@/components/CodeBlock';
import { ComponentPreview } from '@/components/ComponentPreview';
import { PropsTable } from '@/components/PropsTable';

const MenubarPage: FC = () => {
  const [last, setLast] = useState('none');
  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Menubar</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Desktop-style menu bar with dropdown menus and full keyboard support.</p>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Import</h2>
        <CodeBlock code={`import { Menubar } from '@forgedevstack/bear';`} language="tsx" showLineNumbers={false} />
      </section>

      <ComponentPreview title="File and Edit menus" description="Arrow keys move between menus; Enter or Down opens one." code={`<Stack spacing={2}>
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
</Stack>`}>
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
      </ComponentPreview>

      <PropsTable title="Props" rows={[
        { name: "menus", type: "MenubarMenu[]", default: "Required", description: "Menus: id, label, disabled, items" },
        { name: "onSelect", type: "(menuId, itemId) => void", default: "-", description: "Called for every selection" },
        { name: "aria-label", type: "string", default: "Menu bar", description: "Accessible name" },
        { name: "id", type: "string", default: "auto", description: "DOM id; generated when omitted" },
        { name: "testId", type: "string", default: "-", description: "Sets data-testid" },
        { name: "className", type: "string", default: "-", description: "Extra class names" },
      ]} />

      <PropsTable title="MenubarItem" rows={[
        { name: "id", type: "string", default: "Required", description: "Item id" },
        { name: "label", type: "ReactNode", default: "Required", description: "Item content" },
        { name: "shortcut", type: "string", default: "-", description: "Shortcut hint" },
        { name: "disabled", type: "boolean", default: "false", description: "Disable the item" },
        { name: "separator", type: "boolean", default: "false", description: "Render a divider" },
        { name: "onSelect", type: "() => void", default: "-", description: "Item callback" },
      ]} />
    </div>
  );
};

export default MenubarPage;

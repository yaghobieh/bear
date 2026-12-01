import { FC } from 'react';
import { Toolbar, ToolbarSeparator, Button } from '@forgedevstack/bear';
import { CodeBlock } from '@/components/CodeBlock';
import { ComponentPreview } from '@/components/ComponentPreview';
import { PropsTable } from '@/components/PropsTable';

const ToolbarPage: FC = () => {
  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Toolbar</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Grouped controls with roving arrow-key navigation (role toolbar).</p>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Import</h2>
        <CodeBlock code={`import { Toolbar, ToolbarSeparator } from '@forgedevstack/bear';`} language="tsx" showLineNumbers={false} />
      </section>

      <ComponentPreview title="Horizontal toolbar" description="Use arrow keys, Home and End to move focus." code={`<Toolbar aria-label="Formatting">
  <Button size="sm">Bold</Button>
  <Button size="sm">Italic</Button>
  <ToolbarSeparator />
  <Button size="sm">Link</Button>
</Toolbar>`}>
        <Toolbar aria-label="Formatting">
          <Button size="sm">Bold</Button>
          <Button size="sm">Italic</Button>
          <ToolbarSeparator />
          <Button size="sm">Link</Button>
        </Toolbar>
      </ComponentPreview>

      <PropsTable title="Props" rows={[
        { name: "orientation", type: "'horizontal' | 'vertical'", default: "horizontal", description: "Layout and arrow-key axis" },
        { name: "variant", type: "'default' | 'filled' | 'outline'", default: "default", description: "Visual style" },
        { name: "aria-label", type: "string", default: "-", description: "Accessible name" },
        { name: "children", type: "ReactNode", default: "Required", description: "Controls and ToolbarSeparator" },
        { name: "id", type: "string", default: "auto", description: "DOM id; generated when omitted" },
        { name: "testId", type: "string", default: "-", description: "Sets data-testid" },
        { name: "className", type: "string", default: "-", description: "Extra class names" },
      ]} />
    </div>
  );
};

export default ToolbarPage;

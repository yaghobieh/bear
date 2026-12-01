import { FC } from 'react';
import { Stack, Typography, Divider } from '@forgedevstack/bear';
import { CodeBlock } from '@/components/CodeBlock';
import { ComponentPreview } from '@/components/ComponentPreview';
import { PropsTable } from '@/components/PropsTable';

const StackPage: FC = () => {
  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Stack</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">One-dimensional flex layout with consistent spacing and optional dividers between children.</p>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Import</h2>
        <CodeBlock code={`import { Stack } from '@forgedevstack/bear';`} language="tsx" showLineNumbers={false} />
      </section>

      <ComponentPreview title="Horizontal stack" description="Row direction with centered alignment." code={`<Stack direction="row" spacing={3} align="center">
  <Typography>One</Typography>
  <Typography>Two</Typography>
  <Typography>Three</Typography>
</Stack>`}>
        <Stack direction="row" spacing={3} align="center">
          <Typography>One</Typography>
          <Typography>Two</Typography>
          <Typography>Three</Typography>
        </Stack>
      </ComponentPreview>

      <ComponentPreview title="With dividers" description="A divider is inserted between every pair of children." code={`<Stack spacing={2} divider={<Divider />}>
  <Typography>First</Typography>
  <Typography>Second</Typography>
  <Typography>Third</Typography>
</Stack>`}>
        <Stack spacing={2} divider={<Divider />}>
          <Typography>First</Typography>
          <Typography>Second</Typography>
          <Typography>Third</Typography>
        </Stack>
      </ComponentPreview>

      <PropsTable title="Props" rows={[
        { name: "direction", type: "'row' | 'column'", default: "column", description: "Main axis" },
        { name: "spacing", type: "0 | 1 | 2 | 3 | 4 | 5 | 6 | 8", default: "2", description: "Gap between children" },
        { name: "align", type: "'start' | 'center' | 'end' | 'stretch' | 'baseline'", default: "-", description: "Cross-axis alignment" },
        { name: "justify", type: "'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'", default: "-", description: "Main-axis distribution" },
        { name: "wrap", type: "boolean", default: "false", description: "Allow children to wrap" },
        { name: "divider", type: "ReactNode", default: "-", description: "Element rendered between children" },
        { name: "fullWidth", type: "boolean", default: "false", description: "Stretch to parent width" },
        { name: "id", type: "string", default: "auto", description: "DOM id; generated when omitted" },
        { name: "testId", type: "string", default: "-", description: "Sets data-testid" },
        { name: "className", type: "string", default: "-", description: "Extra class names" },
      ]} />
    </div>
  );
};

export default StackPage;

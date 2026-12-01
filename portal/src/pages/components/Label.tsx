import { FC } from 'react';
import { Label, Input, Stack } from '@forgedevstack/bear';
import { CodeBlock } from '@/components/CodeBlock';
import { ComponentPreview } from '@/components/ComponentPreview';
import { PropsTable } from '@/components/PropsTable';

const LabelPage: FC = () => {
  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Label</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Accessible form label with a required indicator and disabled styling.</p>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Import</h2>
        <CodeBlock code={`import { Label } from '@forgedevstack/bear';`} language="tsx" showLineNumbers={false} />
      </section>

      <ComponentPreview title="Required field" description="Pair a label with an input through htmlFor." code={`<Stack spacing={1}>
  <Label htmlFor="label-email" required>Email</Label>
  <Input id="label-email" placeholder="you@bear.dev" />
</Stack>`}>
        <Stack spacing={1}>
          <Label htmlFor="label-email" required>Email</Label>
          <Input id="label-email" placeholder="you@bear.dev" />
        </Stack>
      </ComponentPreview>

      <ComponentPreview title="Sizes" description="Three sizes." code={`<Stack spacing={1}>
  <Label size="sm">Small</Label>
  <Label size="md">Medium</Label>
  <Label size="lg">Large</Label>
</Stack>`}>
        <Stack spacing={1}>
          <Label size="sm">Small</Label>
          <Label size="md">Medium</Label>
          <Label size="lg">Large</Label>
        </Stack>
      </ComponentPreview>

      <PropsTable title="Props" rows={[
        { name: "children", type: "ReactNode", default: "Required", description: "Label text" },
        { name: "htmlFor", type: "string", default: "-", description: "Id of the labelled control" },
        { name: "required", type: "boolean", default: "false", description: "Show the required indicator" },
        { name: "requiredIndicator", type: "ReactNode", default: "*", description: "Custom indicator" },
        { name: "disabled", type: "boolean", default: "false", description: "Muted, non-interactive look" },
        { name: "size", type: "'sm' | 'md' | 'lg'", default: "md", description: "Text size" },
        { name: "translations", type: "{ required?: string }", default: "{ required: 'required' }", description: "Screen-reader text for the indicator" },
        { name: "id", type: "string", default: "auto", description: "DOM id; generated when omitted" },
        { name: "testId", type: "string", default: "-", description: "Sets data-testid" },
        { name: "className", type: "string", default: "-", description: "Extra class names" },
      ]} />
    </div>
  );
};

export default LabelPage;

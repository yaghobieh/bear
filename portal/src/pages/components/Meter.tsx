import { FC } from 'react';
import { Meter, Stack } from '@forgedevstack/bear';
import { CodeBlock } from '@/components/CodeBlock';
import { ComponentPreview } from '@/components/ComponentPreview';
import { PropsTable } from '@/components/PropsTable';

const MeterPage: FC = () => {
  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Meter</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Scalar gauge with low, high and optimum ranges, like the HTML meter element.</p>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Import</h2>
        <CodeBlock code={`import { Meter } from '@forgedevstack/bear';`} language="tsx" showLineNumbers={false} />
      </section>

      <ComponentPreview title="Ranges" description="Colour follows low, high and optimum." code={`<Stack spacing={3}>
  <Meter label="Disk usage" value={30} low={50} high={80} optimum={10} showValue />
  <Meter label="Warning" value={65} low={50} high={80} optimum={10} showValue />
  <Meter label="Critical" value={92} low={50} high={80} optimum={10} showValue />
</Stack>`}>
        <Stack spacing={3}>
          <Meter label="Disk usage" value={30} low={50} high={80} optimum={10} showValue />
          <Meter label="Warning" value={65} low={50} high={80} optimum={10} showValue />
          <Meter label="Critical" value={92} low={50} high={80} optimum={10} showValue />
        </Stack>
      </ComponentPreview>

      <PropsTable title="Props" rows={[
        { name: "value", type: "number", default: "Required", description: "Current value" },
        { name: "min", type: "number", default: "0", description: "Lower bound" },
        { name: "max", type: "number", default: "100", description: "Upper bound" },
        { name: "low", type: "number", default: "-", description: "Upper edge of the low range" },
        { name: "high", type: "number", default: "-", description: "Lower edge of the high range" },
        { name: "optimum", type: "number", default: "-", description: "Ideal value; decides which end is good" },
        { name: "label", type: "ReactNode", default: "-", description: "Visible label" },
        { name: "showValue", type: "boolean", default: "false", description: "Show the formatted value" },
        { name: "formatValue", type: "(value, percent) => string", default: "-", description: "Custom value text" },
        { name: "size", type: "'sm' | 'md' | 'lg'", default: "md", description: "Bar thickness" },
        { name: "id", type: "string", default: "auto", description: "DOM id; generated when omitted" },
        { name: "testId", type: "string", default: "-", description: "Sets data-testid" },
        { name: "className", type: "string", default: "-", description: "Extra class names" },
      ]} />
    </div>
  );
};

export default MeterPage;

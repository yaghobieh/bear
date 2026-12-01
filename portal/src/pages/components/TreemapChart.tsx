import { FC } from 'react';
import { TreemapChart } from '@forgedevstack/bear';
import { CodeBlock } from '@/components/CodeBlock';
import { ComponentPreview } from '@/components/ComponentPreview';
import { PropsTable } from '@/components/PropsTable';

const TreemapChartPage: FC = () => {
  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">TreemapChart</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Proportional rectangles for part-to-whole data.</p>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Import</h2>
        <CodeBlock code={`import { TreemapChart } from '@forgedevstack/bear';`} language="tsx" showLineNumbers={false} />
      </section>

      <ComponentPreview title="Storage by type" description="Area is proportional to value." code={`<TreemapChart
  height={220}
  ariaLabel="Storage by type"
  data={[
    { label: 'Images', value: 40 },
    { label: 'Video', value: 30 },
    { label: 'Docs', value: 15 },
    { label: 'Audio', value: 10 },
    { label: 'Other', value: 5 },
  ]}
/>`}>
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
      </ComponentPreview>

      <PropsTable title="Props" rows={[
        { name: "data", type: "TreemapNode[]", default: "Required", description: "label, value, color" },
        { name: "height", type: "number", default: "200", description: "Chart height in px" },
        { name: "showLabels", type: "boolean", default: "true", description: "Show labels in large cells" },
        { name: "showValues", type: "boolean", default: "true", description: "Show values under labels" },
        { name: "ariaLabel", type: "string", default: "-", description: "Accessible description" },
        { name: "onNodeClick", type: "(node, index) => void", default: "-", description: "Cell click handler" },
        { name: "id", type: "string", default: "auto", description: "DOM id; generated when omitted" },
        { name: "testId", type: "string", default: "-", description: "Sets data-testid" },
        { name: "className", type: "string", default: "-", description: "Extra class names" },
      ]} />
    </div>
  );
};

export default TreemapChartPage;

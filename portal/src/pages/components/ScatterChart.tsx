import { FC } from 'react';
import { ScatterChart } from '@forgedevstack/bear';
import { CodeBlock } from '@/components/CodeBlock';
import { ComponentPreview } from '@/components/ComponentPreview';
import { PropsTable } from '@/components/PropsTable';

const ScatterChartPage: FC = () => {
  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">ScatterChart</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">SVG scatter and bubble chart with multiple series.</p>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Import</h2>
        <CodeBlock code={`import { ScatterChart } from '@forgedevstack/bear';`} language="tsx" showLineNumbers={false} />
      </section>

      <ComponentPreview title="Two series" description="Point size drives bubble radius." code={`<ScatterChart
  height={220}
  ariaLabel="Latency versus requests"
  series={[
    { id: 'a', label: 'API', points: [{ x: 1, y: 3, size: 4 }, { x: 2, y: 5, size: 8 }, { x: 4, y: 4, size: 2 }, { x: 6, y: 8, size: 6 }] },
    { id: 'b', label: 'Web', points: [{ x: 1, y: 6 }, { x: 3, y: 2 }, { x: 5, y: 7 }, { x: 7, y: 3 }] },
  ]}
/>`}>
        <ScatterChart
          height={220}
          ariaLabel="Latency versus requests"
          series={[
            { id: 'a', label: 'API', points: [{ x: 1, y: 3, size: 4 }, { x: 2, y: 5, size: 8 }, { x: 4, y: 4, size: 2 }, { x: 6, y: 8, size: 6 }] },
            { id: 'b', label: 'Web', points: [{ x: 1, y: 6 }, { x: 3, y: 2 }, { x: 5, y: 7 }, { x: 7, y: 3 }] },
          ]}
        />
      </ComponentPreview>

      <PropsTable title="Props" rows={[
        { name: "series", type: "ScatterSeries[]", default: "Required", description: "id, label, color, points[{ x, y, size, label, color }]" },
        { name: "height", type: "number", default: "200", description: "Chart height in px" },
        { name: "showGrid", type: "boolean", default: "true", description: "Draw grid lines" },
        { name: "showAxes", type: "boolean", default: "true", description: "Draw axes" },
        { name: "ariaLabel", type: "string", default: "-", description: "Accessible description" },
        { name: "onPointClick", type: "(point, seriesId) => void", default: "-", description: "Point click handler" },
        { name: "id", type: "string", default: "auto", description: "DOM id; generated when omitted" },
        { name: "testId", type: "string", default: "-", description: "Sets data-testid" },
        { name: "className", type: "string", default: "-", description: "Extra class names" },
      ]} />
    </div>
  );
};

export default ScatterChartPage;

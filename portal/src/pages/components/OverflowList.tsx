import { FC } from 'react';
import { OverflowList, Chip } from '@forgedevstack/bear';
import { CodeBlock } from '@/components/CodeBlock';
import { ComponentPreview } from '@/components/ComponentPreview';
import { PropsTable } from '@/components/PropsTable';

const OverflowListPage: FC = () => {
  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">OverflowList</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Shows as many items as fit and hands the rest to an overflow renderer.</p>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Import</h2>
        <CodeBlock code={`import { OverflowList } from '@forgedevstack/bear';`} language="tsx" showLineNumbers={false} />
      </section>

      <ComponentPreview title="Chips that fit" description="Resize the container to see the count change." code={`<div style={{ width: 280 }}>
  <OverflowList
    items={['React', 'Vue', 'Svelte', 'Solid', 'Angular', 'Qwik']}
    renderItem={(item) => <Chip>{item}</Chip>}
    renderOverflow={(hidden) => <Chip>+{hidden.length}</Chip>}
  />
</div>`}>
        <div style={{ width: 280 }}>
          <OverflowList
            items={['React', 'Vue', 'Svelte', 'Solid', 'Angular', 'Qwik']}
            renderItem={(item) => <Chip>{item}</Chip>}
            renderOverflow={(hidden) => <Chip>+{hidden.length}</Chip>}
          />
        </div>
      </ComponentPreview>

      <PropsTable title="Props" rows={[
        { name: "items", type: "T[]", default: "Required", description: "All items" },
        { name: "renderItem", type: "(item, index) => ReactNode", default: "Required", description: "Renders one visible item" },
        { name: "renderOverflow", type: "(hidden: T[]) => ReactNode", default: "Required", description: "Renders the overflow indicator" },
        { name: "minVisible", type: "number", default: "0", description: "Minimum items always shown" },
        { name: "gap", type: "number", default: "8", description: "Gap in px; must match the CSS gap" },
        { name: "id", type: "string", default: "auto", description: "DOM id; generated when omitted" },
        { name: "testId", type: "string", default: "-", description: "Sets data-testid" },
        { name: "className", type: "string", default: "-", description: "Extra class names" },
      ]} />
    </div>
  );
};

export default OverflowListPage;

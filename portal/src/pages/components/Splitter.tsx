import { FC } from 'react';
import { Splitter, SplitterPanel, Typography } from '@forgedevstack/bear';
import { CodeBlock } from '@/components/CodeBlock';
import { ComponentPreview } from '@/components/ComponentPreview';
import { PropsTable } from '@/components/PropsTable';

const SplitterPage: FC = () => {
  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Splitter</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Resizable panels with drag handles and keyboard resizing.</p>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Import</h2>
        <CodeBlock code={`import { Splitter, SplitterPanel } from '@forgedevstack/bear';`} language="tsx" showLineNumbers={false} />
      </section>

      <ComponentPreview title="Two panels" description="Drag the handle or focus it and use the arrow keys." code={`<div style={{ height: 180, border: '1px solid var(--bear-border-default)' }}>
  <Splitter>
    <SplitterPanel defaultSize={30} minSize={15}><Typography>Sidebar</Typography></SplitterPanel>
    <SplitterPanel><Typography>Content</Typography></SplitterPanel>
  </Splitter>
</div>`}>
        <div style={{ height: 180, border: '1px solid var(--bear-border-default)' }}>
          <Splitter>
            <SplitterPanel defaultSize={30} minSize={15}><Typography>Sidebar</Typography></SplitterPanel>
            <SplitterPanel><Typography>Content</Typography></SplitterPanel>
          </Splitter>
        </div>
      </ComponentPreview>

      <ComponentPreview title="Vertical" description="Stack panels top to bottom." code={`<div style={{ height: 220, border: '1px solid var(--bear-border-default)' }}>
  <Splitter orientation="vertical">
    <SplitterPanel defaultSize={60}><Typography>Top</Typography></SplitterPanel>
    <SplitterPanel><Typography>Bottom</Typography></SplitterPanel>
  </Splitter>
</div>`}>
        <div style={{ height: 220, border: '1px solid var(--bear-border-default)' }}>
          <Splitter orientation="vertical">
            <SplitterPanel defaultSize={60}><Typography>Top</Typography></SplitterPanel>
            <SplitterPanel><Typography>Bottom</Typography></SplitterPanel>
          </Splitter>
        </div>
      </ComponentPreview>

      <PropsTable title="Props" rows={[
        { name: "orientation", type: "'horizontal' | 'vertical'", default: "horizontal", description: "Direction panels are laid out" },
        { name: "onResize", type: "(sizes: number[]) => void", default: "-", description: "Called while dragging" },
        { name: "onResizeEnd", type: "(sizes: number[]) => void", default: "-", description: "Called when a drag or key press ends" },
        { name: "handleLabel", type: "string", default: "Resize panels", description: "Accessible name for handles" },
        { name: "children", type: "SplitterPanel[]", default: "Required", description: "Panels" },
        { name: "id", type: "string", default: "auto", description: "DOM id; generated when omitted" },
        { name: "testId", type: "string", default: "-", description: "Sets data-testid" },
        { name: "className", type: "string", default: "-", description: "Extra class names" },
      ]} />

      <PropsTable title="SplitterPanel props" rows={[
        { name: "defaultSize", type: "number", default: "shared", description: "Starting size in percent" },
        { name: "minSize", type: "number", default: "0", description: "Minimum size in percent" },
        { name: "maxSize", type: "number", default: "100", description: "Maximum size in percent" },
      ]} />
    </div>
  );
};

export default SplitterPage;

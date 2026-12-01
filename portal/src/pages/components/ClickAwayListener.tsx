import { FC, useState } from 'react';
import { ClickAwayListener, Typography } from '@forgedevstack/bear';
import { CodeBlock } from '@/components/CodeBlock';
import { ComponentPreview } from '@/components/ComponentPreview';
import { PropsTable } from '@/components/PropsTable';

const ClickAwayListenerPage: FC = () => {
  const [away, setAway] = useState(false);
  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">ClickAwayListener</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Detects clicks and taps outside its single child.</p>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Import</h2>
        <CodeBlock code={`import { ClickAwayListener } from '@forgedevstack/bear';`} language="tsx" showLineNumbers={false} />
      </section>

      <ComponentPreview title="Outside click" description="Click anywhere outside the box." code={`<ClickAwayListener onClickAway={() => setAway(true)}>
  <div style={{ padding: 16, border: '1px solid var(--bear-border-default)', borderRadius: 8 }}>
    <Typography>{away ? 'You clicked away' : 'Click outside this box'}</Typography>
  </div>
</ClickAwayListener>`}>
        <ClickAwayListener onClickAway={() => setAway(true)}>
          <div style={{ padding: 16, border: '1px solid var(--bear-border-default)', borderRadius: 8 }}>
            <Typography>{away ? 'You clicked away' : 'Click outside this box'}</Typography>
          </div>
        </ClickAwayListener>
      </ComponentPreview>

      <PropsTable title="Props" rows={[
        { name: "children", type: "ReactElement", default: "Required", description: "Single element that can hold a ref" },
        { name: "onClickAway", type: "(event) => void", default: "Required", description: "Called for outside interactions" },
        { name: "mouseEvent", type: "'mousedown' | 'mouseup' | 'click' | false", default: "click", description: "Mouse event to listen to; false disables" },
        { name: "touchEvent", type: "'touchstart' | 'touchend' | false", default: "touchend", description: "Touch event to listen to; false disables" },
        { name: "disabled", type: "boolean", default: "false", description: "Stop listening" },
        { name: "testId", type: "string", default: "-", description: "Sets data-testid" },
      ]} />
    </div>
  );
};

export default ClickAwayListenerPage;

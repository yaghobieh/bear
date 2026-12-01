import { FC } from 'react';
import { NoSsr, Typography } from '@forgedevstack/bear';
import { CodeBlock } from '@/components/CodeBlock';
import { ComponentPreview } from '@/components/ComponentPreview';
import { PropsTable } from '@/components/PropsTable';

const NoSsrPage: FC = () => {
  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">NoSsr</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Renders children only on the client, with an optional fallback for the server and hydration.</p>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Import</h2>
        <CodeBlock code={`import { NoSsr } from '@forgedevstack/bear';`} language="tsx" showLineNumbers={false} />
      </section>

      <ComponentPreview title="Client only" description="The fallback is shown until the component mounts." code={`<NoSsr fallback={<Typography>Loading...</Typography>}>
  <Typography>Rendered on the client</Typography>
</NoSsr>`}>
        <NoSsr fallback={<Typography>Loading...</Typography>}>
          <Typography>Rendered on the client</Typography>
        </NoSsr>
      </ComponentPreview>

      <PropsTable title="Props" rows={[
        { name: "children", type: "ReactNode", default: "-", description: "Client-only content" },
        { name: "fallback", type: "ReactNode", default: "-", description: "Rendered on the server and during hydration" },
        { name: "defer", type: "boolean", default: "false", description: "Wait one extra frame after mount" },
        { name: "testId", type: "string", default: "-", description: "Sets data-testid" },
      ]} />
    </div>
  );
};

export default NoSsrPage;

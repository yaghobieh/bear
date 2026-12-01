import { FC, useState } from 'react';
import { WeekPicker, Typography, Stack } from '@forgedevstack/bear';
import { CodeBlock } from '@/components/CodeBlock';
import { ComponentPreview } from '@/components/ComponentPreview';
import { PropsTable } from '@/components/PropsTable';

const WeekPickerPage: FC = () => {
  const [week, setWeek] = useState<{ start: Date; end: Date } | null>(null);
  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">WeekPicker</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Inline picker that selects a full week.</p>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Import</h2>
        <CodeBlock code={`import { WeekPicker } from '@forgedevstack/bear';`} language="tsx" showLineNumbers={false} />
      </section>

      <ComponentPreview title="Select a week" description="Weeks start on Monday by default." code={`<Stack spacing={2}>
  <WeekPicker value={week} onChange={setWeek} />
  <Typography>{week ? week.start.toDateString() + ' - ' + week.end.toDateString() : 'Nothing selected'}</Typography>
</Stack>`}>
        <Stack spacing={2}>
          <WeekPicker value={week} onChange={setWeek} />
          <Typography>{week ? week.start.toDateString() + ' - ' + week.end.toDateString() : 'Nothing selected'}</Typography>
        </Stack>
      </ComponentPreview>

      <PropsTable title="Props" rows={[
        { name: "value", type: "{ start: Date; end: Date } | null", default: "-", description: "Selected week" },
        { name: "onChange", type: "(range) => void", default: "-", description: "Called with the chosen week" },
        { name: "firstDayOfWeek", type: "number", default: "1", description: "0 is Sunday, 1 is Monday" },
        { name: "locale", type: "string", default: "en-US", description: "Locale for labels" },
        { name: "disabled", type: "boolean", default: "false", description: "Disable interaction" },
        { name: "translations", type: "{ previousMonth?, nextMonth?, week? }", default: "-", description: "Accessible labels" },
        { name: "id", type: "string", default: "auto", description: "DOM id; generated when omitted" },
        { name: "testId", type: "string", default: "-", description: "Sets data-testid" },
        { name: "className", type: "string", default: "-", description: "Extra class names" },
      ]} />
    </div>
  );
};

export default WeekPickerPage;

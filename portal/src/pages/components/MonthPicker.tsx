import { FC, useState } from 'react';
import { MonthPicker, Typography, Stack } from '@forgedevstack/bear';
import { CodeBlock } from '@/components/CodeBlock';
import { ComponentPreview } from '@/components/ComponentPreview';
import { PropsTable } from '@/components/PropsTable';

const MonthPickerPage: FC = () => {
  const [month, setMonth] = useState<Date | null>(null);
  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">MonthPicker</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Inline month and year picker.</p>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Import</h2>
        <CodeBlock code={`import { MonthPicker } from '@forgedevstack/bear';`} language="tsx" showLineNumbers={false} />
      </section>

      <ComponentPreview title="Select a month" description="Navigate years with the arrows." code={`<Stack spacing={2}>
  <MonthPicker value={month} onChange={setMonth} />
  <Typography>{month ? month.toDateString() : 'Nothing selected'}</Typography>
</Stack>`}>
        <Stack spacing={2}>
          <MonthPicker value={month} onChange={setMonth} />
          <Typography>{month ? month.toDateString() : 'Nothing selected'}</Typography>
        </Stack>
      </ComponentPreview>

      <PropsTable title="Props" rows={[
        { name: "value", type: "Date | null", default: "-", description: "Selected month (first day)" },
        { name: "onChange", type: "(date: Date) => void", default: "-", description: "Called with the first day of the month" },
        { name: "minDate", type: "Date", default: "-", description: "Earliest selectable month" },
        { name: "maxDate", type: "Date", default: "-", description: "Latest selectable month" },
        { name: "locale", type: "string", default: "en-US", description: "Month name locale" },
        { name: "disabled", type: "boolean", default: "false", description: "Disable interaction" },
        { name: "translations", type: "{ previousYear?, nextYear? }", default: "-", description: "Accessible labels" },
        { name: "id", type: "string", default: "auto", description: "DOM id; generated when omitted" },
        { name: "testId", type: "string", default: "-", description: "Sets data-testid" },
        { name: "className", type: "string", default: "-", description: "Extra class names" },
      ]} />
    </div>
  );
};

export default MonthPickerPage;

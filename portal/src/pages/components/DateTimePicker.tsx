import { FC, useState } from 'react';
import { DateTimePicker, Typography, Stack } from '@forgedevstack/bear';
import { CodeBlock } from '@/components/CodeBlock';
import { ComponentPreview } from '@/components/ComponentPreview';
import { PropsTable } from '@/components/PropsTable';

const DateTimePickerPage: FC = () => {
  const [value, setValue] = useState<Date | null>(null);
  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">DateTimePicker</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Date and time selection in one control, built on DatePicker and TimePicker.</p>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Import</h2>
        <CodeBlock code={`import { DateTimePicker } from '@forgedevstack/bear';`} language="tsx" showLineNumbers={false} />
      </section>

      <ComponentPreview title="Date and time" description="Pick a date first; the time field then unlocks." code={`<Stack spacing={2}>
  <DateTimePicker label="Meeting" value={value} onChange={setValue} />
  <Typography>{value ? value.toLocaleString() : 'Nothing selected'}</Typography>
</Stack>`}>
        <Stack spacing={2}>
          <DateTimePicker label="Meeting" value={value} onChange={setValue} />
          <Typography>{value ? value.toLocaleString() : 'Nothing selected'}</Typography>
        </Stack>
      </ComponentPreview>

      <PropsTable title="Props" rows={[
        { name: "value", type: "Date | null", default: "-", description: "Selected date and time" },
        { name: "onChange", type: "(value: Date | null) => void", default: "-", description: "Called when either part changes" },
        { name: "label", type: "string", default: "-", description: "Field label" },
        { name: "error", type: "string", default: "-", description: "Error text" },
        { name: "helperText", type: "string", default: "-", description: "Helper text" },
        { name: "minDate", type: "Date", default: "-", description: "Earliest date" },
        { name: "maxDate", type: "Date", default: "-", description: "Latest date" },
        { name: "minuteStep", type: "number", default: "5", description: "Minute interval" },
        { name: "size", type: "'sm' | 'md' | 'lg'", default: "-", description: "Field size" },
        { name: "variant", type: "'default' | 'filled' | 'outline'", default: "-", description: "Field style" },
        { name: "disabled", type: "boolean", default: "false", description: "Disable both fields" },
        { name: "dateProps", type: "Partial<DatePickerProps>", default: "-", description: "Forwarded to the date field" },
        { name: "timeProps", type: "Partial<TimePickerProps>", default: "-", description: "Forwarded to the time field" },
        { name: "id", type: "string", default: "auto", description: "DOM id; generated when omitted" },
        { name: "testId", type: "string", default: "-", description: "Sets data-testid" },
        { name: "className", type: "string", default: "-", description: "Extra class names" },
      ]} />
    </div>
  );
};

export default DateTimePickerPage;

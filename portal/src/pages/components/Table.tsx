import { FC } from 'react';
import { Table, TableHead, TableBody, TableRow, TableCell } from '@forgedevstack/bear';
import { CodeBlock } from '@/components/CodeBlock';
import { ComponentPreview } from '@/components/ComponentPreview';
import { PropsTable } from '@/components/PropsTable';

const TablePage: FC = () => {
  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Table</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Composable semantic table: Table, TableHead, TableBody, TableRow and TableCell.</p>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Import</h2>
        <CodeBlock code={`import { Table, TableHead, TableBody, TableRow, TableCell } from '@forgedevstack/bear';`} language="tsx" showLineNumbers={false} />
      </section>

      <ComponentPreview title="Striped table" description="Hoverable rows with a caption." code={`<Table variant="striped" hoverable caption="Team scores">
  <TableHead>
    <TableRow>
      <TableCell header>Name</TableCell>
      <TableCell header align="right">Score</TableCell>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow><TableCell>Ada</TableCell><TableCell align="right">92</TableCell></TableRow>
    <TableRow selected><TableCell>Bea</TableCell><TableCell align="right">88</TableCell></TableRow>
    <TableRow><TableCell>Cam</TableCell><TableCell align="right">79</TableCell></TableRow>
  </TableBody>
</Table>`}>
        <Table variant="striped" hoverable caption="Team scores">
          <TableHead>
            <TableRow>
              <TableCell header>Name</TableCell>
              <TableCell header align="right">Score</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow><TableCell>Ada</TableCell><TableCell align="right">92</TableCell></TableRow>
            <TableRow selected><TableCell>Bea</TableCell><TableCell align="right">88</TableCell></TableRow>
            <TableRow><TableCell>Cam</TableCell><TableCell align="right">79</TableCell></TableRow>
          </TableBody>
        </Table>
      </ComponentPreview>

      <PropsTable title="Props" rows={[
        { name: "size", type: "'sm' | 'md' | 'lg'", default: "md", description: "Cell padding" },
        { name: "variant", type: "'default' | 'striped' | 'bordered'", default: "default", description: "Visual style" },
        { name: "hoverable", type: "boolean", default: "false", description: "Highlight rows on hover" },
        { name: "stickyHeader", type: "boolean", default: "false", description: "Keep header visible while scrolling" },
        { name: "caption", type: "ReactNode", default: "-", description: "Caption above the table" },
        { name: "id", type: "string", default: "auto", description: "DOM id; generated when omitted" },
        { name: "testId", type: "string", default: "-", description: "Sets data-testid" },
        { name: "className", type: "string", default: "-", description: "Extra class names" },
      ]} />

      <PropsTable title="TableRow props" rows={[
        { name: "selected", type: "boolean", default: "false", description: "Highlights the row" },
      ]} />

      <PropsTable title="TableCell props" rows={[
        { name: "header", type: "boolean", default: "false", description: "Render a th" },
        { name: "align", type: "'left' | 'center' | 'right'", default: "left", description: "Text alignment" },
        { name: "scope", type: "'col' | 'row'", default: "-", description: "Header scope" },
      ]} />
    </div>
  );
};

export default TablePage;

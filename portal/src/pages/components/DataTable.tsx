import { FC, useState } from 'react';
import { ComponentPreview } from '@/components/ComponentPreview';
import { DocPage } from '@/components/DocPage';
import { PropsTable } from '@/components/PropsTable';
import { LinesOfCode } from '@/components/LinesOfCode';
import { BearIcons, Alert, Card, Checkbox } from '@forgedevstack/bear';
import { usePortalLanguage } from '@/hooks/usePortalLanguage';
import { DOCS_TEXT } from '@/constants/docs-i18n.const';

const DATA_TABLE_PROPS = [
  { name: 'data', type: 'T[]', description: 'Table row data' },
  { name: 'columns', type: 'DataTableColumn<T>[]', description: 'Column definitions with header, accessor, and cell' },
  { name: 'rowKey', type: '(row, index) => string | number', description: 'Unique key per row' },
  { name: 'variant', type: "'simple' | 'striped' | 'bordered'", default: 'simple', description: 'Table visual style' },
  { name: 'loading', type: 'boolean', default: 'false', description: 'Show loading overlay' },
  { name: 'emptyContent', type: 'ReactNode', description: 'Content when data is empty' },
  { name: 'onRowClick', type: '(row, index) => void', description: 'Row click handler' },
  { name: 'clickable', type: 'boolean', description: 'Pointer cursor on rows' },
  { name: 'sortColumn', type: 'string', description: 'Active sort column key' },
  { name: 'sortDirection', type: "'asc' | 'desc'", description: 'Sort direction' },
  { name: 'onSort', type: '(column: string) => void', description: 'Sort change handler' },
  { name: 'compact', type: 'boolean', description: 'Reduced row padding' },
  { name: 'stickyHeader', type: 'boolean', description: 'Pin header while scrolling' },
  { name: 'maxHeight', type: 'string | number', description: 'Scrollable body max height' },
  { name: 'selectable', type: 'boolean', default: 'false', description: 'New in 1.3.8. Adds a checkbox column with select all' },
  { name: 'selectedKeys', type: '(string | number)[]', description: 'Controlled selected row keys' },
  { name: 'onSelectionChange', type: '(keys: (string | number)[]) => void', description: 'Called with the new selection' },
  { name: 'translations', type: '{ selectAll?: string; selectRow?: string }', description: 'Accessible labels for the checkboxes' },
];

const DataTablePage: FC = () => {
  const { language } = usePortalLanguage();
  const t = DOCS_TEXT[language];
  const sampleData = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
    { id: 3, name: 'Bob Wilson', email: 'bob@example.com', role: 'Editor' },
  ];
  const [selected, setSelected] = useState<number[]>([1]);

  const toggleRow = (id: number) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const allSelected = selected.length === sampleData.length;

  return (
    <DocPage
      title="DataTable"
      description={t.dataTableDesc}
      componentName="DataTable"
      icon={<LinesOfCode lines={280} />}
    >
      {/* Grid Table Reference Card */}
      <Card className="mb-8 p-4 bg-gradient-to-r from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20 border-pink-200 dark:border-pink-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <BearIcons.TableIcon size={24} className="text-pink-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                Need more power? Try Grid Table
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                For advanced features like drag-and-drop columns, virtual scrolling, mobile drawer, 
                and headless architecture, check out our standalone <strong>@forgedevstack/grid-table</strong> package.
              </p>
            </div>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <a
              href="https://www.npmjs.com/package/@forgedevstack/grid-table"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-pink-500 hover:bg-pink-600 text-white text-sm font-medium transition-colors"
            >
              <BearIcons.PackageIcon size={16} />
              npm
            </a>
            <a
              href="https://github.com/yaghobieh/grid-table"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium transition-colors"
            >
              <BearIcons.GithubIcon size={16} />
              GitHub
            </a>
          </div>
        </div>
      </Card>

      <ComponentPreview
        title="Basic Table"
        description="Simple data display with columns."
        code={`const columns = [
  { key: 'name', header: 'Name' },
  { key: 'email', header: 'Email' },
  { key: 'role', header: 'Role' },
];

<DataTable data={data} columns={columns} />`}
      >
        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-gray-900 dark:text-white">Name</th>
                <th className="px-4 py-3 text-left font-medium text-gray-900 dark:text-white">Email</th>
                <th className="px-4 py-3 text-left font-medium text-gray-900 dark:text-white">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {sampleData.map(row => (
                <tr key={row.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="px-4 py-3 text-gray-900 dark:text-white">{row.name}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{row.email}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-bear-100 dark:bg-bear-900/30 text-bear-700 dark:text-bear-300">
                      {row.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ComponentPreview>

      <ComponentPreview
        title="With Sorting"
        description="Sortable columns for data organization."
        code={`<DataTable
  data={data}
  columns={columns}
  sortable
  defaultSort={{ key: 'name', direction: 'asc' }}
/>`}
      >
        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-gray-900 dark:text-white cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">
                  <div className="flex items-center gap-2">
                    Name
                    <span className="text-bear-500">↓</span>
                  </div>
                </th>
                <th className="px-4 py-3 text-left font-medium text-gray-900 dark:text-white cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">
                  <div className="flex items-center gap-2">
                    Email
                    <span className="text-gray-400">↕</span>
                  </div>
                </th>
                <th className="px-4 py-3 text-left font-medium text-gray-900 dark:text-white">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {[...sampleData].sort((a, b) => a.name.localeCompare(b.name)).map(row => (
                <tr key={row.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="px-4 py-3 text-gray-900 dark:text-white">{row.name}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{row.email}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{row.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ComponentPreview>

      <ComponentPreview
        title="With Pagination"
        description="Page through large datasets."
        code={`<DataTable
  data={data}
  columns={columns}
  pagination
  pageSize={10}
/>`}
      >
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-gray-900 dark:text-white">Name</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-900 dark:text-white">Email</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {sampleData.slice(0, 2).map(row => (
                  <tr key={row.id}>
                    <td className="px-4 py-3 text-gray-900 dark:text-white">{row.name}</td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{row.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between px-2">
            <span className="text-sm text-gray-500">Showing 1-2 of 3</span>
            <div className="flex gap-1">
              <button className="px-3 py-1 text-sm rounded border border-gray-300 dark:border-gray-600 text-gray-400 cursor-not-allowed">Prev</button>
              <button className="px-3 py-1 text-sm rounded bg-bear-500 text-white">1</button>
              <button className="px-3 py-1 text-sm rounded border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">2</button>
              <button className="px-3 py-1 text-sm rounded border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">Next</button>
            </div>
          </div>
        </div>
      </ComponentPreview>

      <ComponentPreview
        title="Row Selection"
        description="Select rows for bulk actions."
        code={`<DataTable
  data={data}
  columns={columns}
  selectable
  onSelectionChange={(selected) => console.log(selected)}
/>`}
      >
        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-4 py-3 w-12">
                  <Checkbox
                    size="sm"
                    checked={allSelected}
                    indeterminate={selected.length > 0 && !allSelected}
                    onChange={() => setSelected(allSelected ? [] : sampleData.map((r) => r.id))}
                  />
                </th>
                <th className="px-4 py-3 text-left font-medium text-gray-900 dark:text-white">Name</th>
                <th className="px-4 py-3 text-left font-medium text-gray-900 dark:text-white">Email</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {sampleData.map((row, idx) => (
                <tr key={row.id} className={idx === 0 ? 'bg-bear-50 dark:bg-bear-900/20' : ''}>
                  <td className="px-4 py-3">
                    <Checkbox size="sm" checked={selected.includes(row.id)} onChange={() => toggleRow(row.id)} />
                  </td>
                  <td className="px-4 py-3 text-gray-900 dark:text-white">{row.name}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{row.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ComponentPreview>

      <PropsTable title={t.props} rows={DATA_TABLE_PROPS} />
    </DocPage>
  );
};

export default DataTablePage;


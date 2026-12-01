import type { Meta, StoryObj } from '@storybook/react';
import { BearProvider, Table, TableHead, TableBody, TableRow, TableCell } from '@forgedevstack/bear';

const meta: Meta<typeof Table> = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: { description: { component: "Composable semantic table: Table, TableHead, TableBody, TableRow and TableCell. Wrap your tree in BearProvider so theme tokens apply." } },
  },
};

export default meta;

type Story = StoryObj<typeof Table>;

const StripedTableDemo = () => {
  return (
    <BearProvider>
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
    </BearProvider>
  );
};

export const StripedTable: Story = { render: () => <StripedTableDemo /> };

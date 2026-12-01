# Bear UI

React components, a theme provider, and AeroCraft-powered styles.

Package: [@forgedevstack/bear](https://www.npmjs.com/package/@forgedevstack/bear)
Version in this repository: 1.3.8
Documentation: [bearui.com](https://bearui.com)
Author: John Yaghobieh

## Install

```bash
npm install @forgedevstack/bear
```

The core package contains the components, hooks, and the theme. Optional libraries live in separate packages:

| Package | Purpose |
|---|---|
| @forgedevstack/bear-icons | Icon set |
| @forgedevstack/bear-grid | Advanced data grid (pin, grouping, Excel export) |
| @forgedevstack/bear-blocks | Page-level blocks such as DashboardBlock and ListBlock |
| @forgedevstack/bear-x-charts | Charts as a standalone entry |
| @forgedevstack/bear-x-ai | AI chat building blocks |
| @forgedevstack/bear-x-code | Code editing components |
| @forgedevstack/bear-map | Map component |
| @forgedevstack/kanban | Kanban board |
| @forgedevstack/calendar | Event calendar and timeline |

Some of these are not published to npm yet. The portal libraries page lists the current status.

## Quick start

Import the stylesheet once and wrap your tree in the provider.

```tsx
import '@forgedevstack/bear/styles.css';
import { BearProvider, Button, Card, CardBody, Stack, Typography } from '@forgedevstack/bear';

export function App() {
  return (
    <BearProvider colorScheme="system" theme={{ colors: { primary: '#ec4899' } }}>
      <Card>
        <CardBody>
          <Stack spacing={3}>
            <Typography variant="h4">Bear</Typography>
            <Button variant="primary">Save</Button>
          </Stack>
        </CardBody>
      </Card>
    </BearProvider>
  );
}
```

`colorScheme` accepts `light`, `dark`, or `system`. Dark mode follows the `.dark` class set by the provider.

## What is new in 1.3.8

New components:

- Layout and structure: Stack, Table (with TableHead, TableBody, TableRow, TableCell), Splitter (with SplitterPanel), OverflowList
- Forms and pickers: Label, MonthPicker, WeekPicker, DateTimePicker
- Navigation and actions: Toolbar (with ToolbarSeparator), Menubar
- Utilities: NoSsr, ClickAwayListener
- Data display: Meter, ScatterChart, TreemapChart

Enhancements:

- Tabs accepts `orientation="vertical"` and supports arrow, Home, and End keys in the tab list.
- DataTable supports row selection through `selectable`, `selectedKeys`, and `onSelectionChange`.

See [CHANGELOG.md](CHANGELOG.md) for the full list. There are no breaking changes in this release.

## Components

| Area | Examples |
|---|---|
| Actions | Button, ButtonGroup, ToggleGroup, Fab, SplitButton, Toolbar, Menubar |
| Forms | Input, Select, Checkbox, Radio, Switch, Slider, Label, DatePicker, TimePicker, DateTimePicker, MonthPicker, WeekPicker |
| Overlays | Modal, Drawer, AlertDialog, Popover, Tooltip, Menu, CommandPalette |
| Feedback | Alert, Toast, Spinner, Progress, Meter, Skeleton, Badge |
| Layout | Container, Flex, Stack, Grid, Paper, Divider, ScrollArea, Splitter, OverflowList |
| Data | DataTable, Table, Chart, Calendar, Timeline |
| Utilities | NoSsr, ClickAwayListener, Portal, VisuallyHidden |

Charts are zero-dependency SVG components: bar, line, area, pie, donut, radar, funnel, stacked, scatter, and treemap, plus Sparkline, Gauge, RingProgress, and Heatmap.

## Conventions

Every component follows the same structure: `Name.tsx`, `Name.types.ts`, `Name.const.ts`, and `index.ts`. Components use the `Bear-Name` class prefix, named exports, a `testId` prop, and an optional `id` that is generated when omitted. Text that users read, such as accessible labels, is exposed through props with defaults so it can be translated.

## Development

```bash
npm install
npm run build          # library build into dist/
npx tsc --noEmit -p .  # type check

cd portal
npm install
npm run dev            # portal on Vite and Storybook on port 6006
npm run build          # portal and Storybook production build
```

The portal links to the local build through `"@forgedevstack/bear": "file:.."`, so build the library first and the portal picks up the changes.

## Release checklist

1. Update the version with `npm version <x.y.z> --no-git-tag-version`.
2. Add the entry to `CHANGELOG.md` and `portal/src/constants/changelog.const.ts`.
3. Add or update the portal page, props table, and Storybook story for each component.
4. Run the root build, then the portal build.

## License

MIT. John Yaghobieh and the ForgeStack team.

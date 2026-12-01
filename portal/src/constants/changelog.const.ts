export interface ChangelogEntry {
  version: string;
  date: string;
  tag: 'major' | 'minor' | 'patch';
  sections: {
    title: string;
    items: string[];
  }[];
}

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: '1.3.8',
    date: 'December 1, 2026',
    tag: 'minor',
    sections: [
      {
        title: 'Added',
        items: [
          'Stack - one-dimensional flex layout with spacing and dividers.',
          'Label - form label with required indicator.',
          'Meter - scalar gauge with low, high and optimum ranges.',
          'NoSsr - client-only rendering with a fallback.',
          'ClickAwayListener - outside click and tap detection.',
          'Toolbar and ToolbarSeparator - grouped controls with arrow-key navigation.',
          'Table, TableHead, TableBody, TableRow, TableCell - composable semantic table.',
          'OverflowList - shows the items that fit and renders the rest through a callback.',
          'Splitter and SplitterPanel - resizable panels with pointer and keyboard resizing.',
          'Menubar - desktop-style menu bar with keyboard support.',
          'MonthPicker, WeekPicker, DateTimePicker - month, week, and date-time selection.',
          'ScatterChart, TreemapChart - new SVG chart types.',
        ],
      },
      {
        title: 'Changed',
        items: [
          'Tabs - new orientation prop (horizontal or vertical) and arrow, Home and End key navigation in the tab list.',
          'DataTable - selectable, selectedKeys, onSelectionChange and translations add a checkbox column with select all.',
        ],
      },
    ],
  },
  {
    version: '1.3.7',
    date: 'November 5, 2026',
    tag: 'patch',
    sections: [
      {
        title: 'Fixed',
        items: [
          'LoadingOverlay opacity and blur apply to the backdrop. The spinner and label stay opaque.',
          'ActiveBar default selection uses the theme primary color.',
          'Alert standard colors follow Bear success, info, warning, and danger tokens, including dark mode.',
          'Menu, Dropdown, Popover, ContextMenu, and Spotlight trap focus. Tooltip and HoverCard do not.',
          'Map markers with draggable call onMarkerDrag with the new latitude and longitude.',
        ],
      },
      {
        title: 'Added',
        items: [
          'Line and area charts accept series and share one scale.',
          'bear-blocks exports ListBlock next to DashboardBlock.',
        ],
      },
    ],
  },
  {
    version: '1.3.6',
    date: 'October 25, 2026',
    tag: 'minor',
    sections: [
      {
        title: 'Added',
        items: [
          'bear_flutter: Button, TextField, Card, AppBar, List, Dialog, and BottomSheet on the Bear tokens. Free.',
          '@forgedevstack/bear-grid: column pin, row grouping, and Excel export. DataTable sort and sticky header stay free. Pro is $9 a year and the key arrives by email.',
          '@forgedevstack/bear-blocks: a free DashboardBlock.',
          'Pricing page, Storybook entries, sandbox recipes, and page-aware Ask Bear.',
          'Home and libraries feature @forgedevstack/bear-icons. Core still renders without that package.',
        ],
      },
    ],
  },
  {
    version: '1.3.5',
    date: 'October 17, 2026',
    tag: 'minor',
    sections: [
      {
        title: 'Added',
        items: [
          '@forgedevstack/bear-x-charts, bear-x-ai, and bear-x-code as optional packages. Tree stays in Core.',
          '@forgedevstack/bear-map and @forgedevstack/kanban as separate libraries',
          'Portal Libraries page, Storybook package stories, and sandbox install names',
          'Core still exports the same components. MediaPlayer stays Torch. RichEditor stays Ink.',
        ],
      },
    ],
  },
  {
    version: '1.3.4',
    date: 'September 22, 2026',
    tag: 'patch',
    sections: [
      {
        title: 'Added',
        items: [
          'ToggleGroup & ToggleGroupItem: WAI-ARIA segmented controls supporting single & multiple selections with roving tabindex keyboard navigation',
          'Lotso bear visual redesign: modern crisp SVG mascot, favicon, and bouncy BearLoader',
          'Interactive Bear Video Showcase featuring chapter navigation and motion demos',
          'Standardized useFocusTrap hook with initial focus, cycle loops, and clean focus restoration on unmount',
          'New EmptyState presets: "no-data", "404", "offline", "filter-empty" with smart fallback titles and descriptions',
          'New @bear-icons: BearIcon, LotsoIcon, BearFaceIcon, and PawIcon',
        ],
      },
      {
        title: 'Fixed',
        items: [
          'FORGE-134 (#85): Overlay openEffect & closeEffect parity across Modal, Menu, Popover, Tooltip, and HoverCard',
          'FORGE-135 (#84): Standardized focus trap and focus restore across Modal, Drawer, AlertDialog, CommandPalette, and BottomSheet',
          'FORGE-133 (#82): Density parity (compact, normal, comfortable) supported across Select, ChipGroup, and AppBar',
          'FORGE-155 (#86): Resolved useBearId hook consistency and removed legacy references',
          'FORGE-138 (#83): Complete PropsTable coverage and live examples for all new components',
        ],
      },
    ],
  },
  {
    version: '1.3.3',
    date: 'September 10, 2026',
    tag: 'patch',
    sections: [
      {
        title: 'Added',
        items: [
          'AI chat kit: PromptComposer, StreamingMessage, ThinkingBlock, PromptSuggestions, MessageActions, ChatError, ToolCall, CitationList, ApprovalCard, ModelSelect, ContextMeter, ArtifactCard, ChatBubble',
          'Chat and FloatingChat tokenized surfaces, stick-to-bottom, live region, attach/stop',
          'Drawer temporary, persistent, and permanent variants',
          'ThemeSwitcher plus BearProvider colorScheme (light / dark / system) and reducedMotion',
          'EmptyState presets: empty, search, inbox, error',
        ],
      },
      {
        title: 'Fixed',
        items: [
          'Select chevron and check work when bear-icons is omitted',
          'Chat no longer force-scrolls unless the user is already at the bottom',
        ],
      },
    ],
  },
  {
    version: '1.3.2',
    date: 'August 28, 2026',
    tag: 'patch',
    sections: [
      {
        title: 'Fixed',
        items: [
          'Right-side Drawer stays on the right and slides out to the right; close control on the inner edge',
        ],
      },
      {
        title: 'Added',
        items: [
          '@forgedevstack/bear-icons — default Bear install includes icons; skip with --omit=optional, or install the icon package alone',
          'Drawer openEffect, closeEffect, and effect={{ open, close }} (same motion set as Select)',
          'Chart type radar, funnel, and stacked; pieView "half" | "rose"; explodeIndex; line stepped',
          'Gauge variant linear | ring',
          'Sparkline variant bars and showLastPoint',
          'Heatmap cellShape circle',
          'TimelineChart variant points',
          'RingProgress variant half',
        ],
      },
    ],
  },
  {
    version: '1.3.1',
    date: 'August 23, 2026',
    tag: 'patch',
    sections: [
      {
        title: 'Added',
        items: [
          'openEffect, closeEffect, and effect={{ open, close }} on Select, Dropdown, DatePicker, DateRangePicker, TimePicker, and Calendar',
          'OverlayPortal stays mounted through the close animation',
        ],
      },
      {
        title: 'Fixed',
        items: [
          'DatePicker calendar stays on the input while the page or drawer scrolls',
          'TimePicker dropdown portals above cards and drawers',
          'Select and Dropdown no longer flash from the top-left before the first layout',
          'GradientText WebKit clip so short strings stay readable',
          'SegmentedControl selected chip is visible in light and dark',
          'RichEditor heading and color menus sit above the textarea, with toolbar tooltips and SignPad insert',
          'SignPad X mark and baseline sit above the canvas',
        ],
      },
      {
        title: 'Changed',
        items: [
          'Code review pass on Rating, Resizable, Result, RingProgress, ScrollArea, SegmentedControl, RichEditor, TreeSelect, TreeView, and Typography',
        ],
      },
    ],
  },
  {
    version: '1.3.0',
    date: 'August 19, 2026',
    tag: 'minor',
    sections: [
      {
        title: 'Added',
        items: [
          'ModalsProvider — imperative open, confirm, close, and closeAll (FORGE-9)',
        ],
      },
      {
        title: 'Fixed',
        items: [
          'Modal and Drawer sit above backdrop blur (FORGE-84, FORGE-85)',
          'SignPad captures mouse and touch signatures again (FORGE-87)',
          'Toast and Snackbar surfaces and description contrast in dark and light (FORGE-86)',
        ],
      },
    ],
  },
  {
    version: '1.2.9',
    date: 'August 14, 2026',
    tag: 'patch',
    sections: [
      {
        title: 'Fixed',
        items: [
          'StatCard bear-* prefixes so dashboard kit works in light mode',
          'Stepper active/pending contrast in light mode',
        ],
      },
      {
        title: 'Portal',
        items: [
          'Kit PropsTables; clickable form Stepper',
          'RichEditor banner → Ink',
          'Calendar banner → Forge Calendar',
        ],
      },
    ],
  },
  {
    version: '1.2.8',
    date: 'August 8, 2026',
    tag: 'patch',
    sections: [
      {
        title: 'Added',
        items: [
          'AppShell — header, navbar, main, aside, footer layout',
          'Banner — severity announcement strip with dismiss + sticky',
          'Portal docs for AppShell and Banner',
        ],
      },
    ],
  },
  {
    version: '1.2.7',
    date: 'August 1, 2026',
    tag: 'patch',
    sections: [
      {
        title: 'Added',
        items: [
          'PageHeader + useBreakpoint',
          'Bear-{Component}-{alphanumeric} DOM ids',
          'Shared Toast/Snackbar live-region utilities',
          'Backdrop transitions; Modal/Drawer compose Backdrop',
          'MessageList overscan + prepend scroll anchoring',
          'ChipGroup size presets + overflow menu / delete-all',
          'Portal dashboard / form / auth template kits (EN+ES)',
          'CI smoke: RTL dir + Toast aria-live',
        ],
      },
      {
        title: 'Changed',
        items: [
          'Density compact honored by Button, Input, Chip, Tabs',
          'Select native FormControl parity',
          'Autocomplete/EmptyState dual-mode overlay tokens',
        ],
      },
    ],
  },
  {
    version: '1.2.6',
    date: 'July 24, 2026',
    tag: 'patch',
    sections: [
      {
        title: 'Added',
        items: [
          'AppBar — dense, disableGutters, enableColorOnDark',
          'Backdrop — scrim overlay with blur/invisible modes',
          'ChipGroup — avatar/tag groups with +N overflow',
          'Select native, displayEmpty, renderValue implementation',
          'MessageList virtualization for long conversations',
          'Progress bufferValue + label; ListItem secondaryAction',
          'Portal category landings and Phase 6 docs completion',
        ],
      },
      {
        title: 'Changed',
        items: [
          'Toast aria-live announcements by severity',
          'RTL wired into Drawer, Input, Stepper, Breadcrumbs',
          'BottomNavigation and Chip dual-mode theme tokens',
          'Portal top banner / version popup for 1.2.6',
        ],
      },
    ],
  },
  {
    version: '1.2.4',
    date: 'June 14, 2026',
    tag: 'minor',
    sections: [
      {
        title: 'Added',
        items: [
          'ToggleButton & ToggleButtonGroup — exclusive or multi-select toggles',
          'FormControl — label, error, helper, disabled propagation via context',
          'Snackbar — createPortal with custom container support',
          'TableSkeleton, FormSkeleton, CardSkeleton loading placeholders',
          'CssBaseline — global box-sizing and body reset',
          'Bear IDs — useBearId generates Bear_component_123456 format',
          'BearProvider direction (RTL), density, defaultProps, controlled mode',
          'Input multiline — rows, minRows, maxRows, readOnly, inputRef',
        ],
      },
      {
        title: 'Changed',
        items: [
          'Button — disableRipple, href, component polymorphism',
          'Modal & Drawer — MUI-parity props',
          'FormField integrates FormControl context',
          '72 new *.const.ts root-class files across components',
        ],
      },
    ],
  },
  {
    version: '1.2.3',
    date: 'April 13, 2026',
    tag: 'minor',
    sections: [
      {
        title: 'Changed',
        items: [
          'Migrated from Tailwind CSS to AeroCraft (@forgedevstack/aerocraft)',
          'PostCSS bear-variants plugin for dark:, hover:, focus: utilities',
          'Drawer refactored — constants and utils extracted',
        ],
      },
    ],
  },
  {
    version: '1.2.2',
    date: 'March 24, 2026',
    tag: 'minor',
    sections: [
      {
        title: 'Added',
        items: [
          'AnimatedCounter, GlowCard, MediaPlayer, Heatmap, TagCloud',
          'CurrencyInput, TimelineChart, ImageAnnotation',
        ],
      },
    ],
  },
];

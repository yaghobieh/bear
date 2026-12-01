/**
 * Navigation constants for Bear Portal
 */

export interface NavItem {
  path: string;
  label: string;
  icon?: string;
  badge?: string;
  children?: NavItem[];
  external?: boolean;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
  icon?: string;
}

export const BEAR_VERSION = '1.3.8';

export const VERSION_HIGHLIGHT_BY_VERSION: Record<string, string> = {
  '1.3.8': 'Stack · Table · Splitter · Menubar · new pickers and charts',
  '1.3.7': 'Overlay fixes · focus traps · chart series · ListBlock',
  '1.3.6': 'Flutter · Bear Grid · icons · $9 Pro',
  '1.3.5': 'Bear X charts, tree, AI, code · bear-map · kanban',
  '1.3.4': 'ToggleGroup · Lotso redesign · Overlay effects parity · Focus traps',
  '1.3.3': 'AI chat kit · Drawer variants · system theme',
  '1.3.2': 'Drawer close effects · no-icons install · Chart views',
  '1.3.1': 'Overlay open/close effects · Select · DatePicker',
  '1.3.0': 'ModalsProvider · overlays above blur · SignPad',
};

export const VERSION_HIGHLIGHT_FALLBACK = 'Flutter · Bear Grid · icons · $9 Pro';

/** Main Bear UI repository */
export const GITHUB_URL = 'https://github.com/yaghobieh/bear';
export const STORYBOOK_DEV_URL = 'http://localhost:6006';
export const STORYBOOK_PROD_PATH = '/storybook/';

export const resolveStorybookHref = (): string => {
  if (import.meta.env.DEV) {
    return STORYBOOK_DEV_URL;
  }
  return STORYBOOK_PROD_PATH;
};

export const STORYBOOK_QUERY_PATH = 'path';
export const STORYBOOK_DOCS_PREFIX = '/docs/';
export const STORYBOOK_DOCS_SUFFIX = '--docs';
export const COMPONENTS_PATH_PREFIX = '/components/';
export const COMPONENTS_CATEGORY_SEGMENT = '/category/';

export const STORYBOOK_EXPORT_BY_SLUG: Record<string, string> = {
  fab: 'Fab',
  'hover-card': 'HoverCard',
  'context-menu': 'ContextMenu',
  'otp-input': 'OTPInput',
  'qr-code': 'QRCode',
  'json-viewer': 'JsonViewer',
  'bar-chart': 'Chart',
  'stacked-chart': 'Chart',
  'line-chart': 'Chart',
  'area-chart': 'Chart',
  'pie-chart': 'Chart',
  'polar-chart': 'Chart',
  'donut-chart': 'Chart',
  'radar-chart': 'Chart',
  'funnel-chart': 'Chart',
};

const toComponentExportName = (slug: string): string => {
  if (STORYBOOK_EXPORT_BY_SLUG[slug]) {
    return STORYBOOK_EXPORT_BY_SLUG[slug];
  }
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => `${part.slice(0, 1).toUpperCase()}${part.slice(1)}`)
    .join('');
};

export const isComponentDocsPath = (pathname: string): boolean =>
  pathname.startsWith(COMPONENTS_PATH_PREFIX) && !pathname.includes(COMPONENTS_CATEGORY_SEGMENT);

export const resolveStorybookHrefForPath = (pathname: string): string => {
  const base = resolveStorybookHref();
  if (!isComponentDocsPath(pathname)) {
    return base;
  }
  const slug = pathname.split('/').filter(Boolean).pop() ?? '';
  const exportName = toComponentExportName(slug);
  const storyId = `components-${exportName.toLowerCase()}${STORYBOOK_DOCS_SUFFIX}`;
  const root = base.endsWith('/') ? base : `${base}/`;
  return `${root}?${STORYBOOK_QUERY_PATH}=${STORYBOOK_DOCS_PREFIX}${storyId}`;
};

export const NPM_URL = 'https://www.npmjs.com/package/@forgedevstack/bear';
export const CLI_NPM_URL = 'https://www.npmjs.com/package/@forgedevstack/forge-cli';
export const FORGESTACK_URL = 'https://forgedevstack.com';

/** CMS Admin */
export const ADMIN_URL = import.meta.env?.VITE_ADMIN_URL ?? '/admin';

export const NAVIGATION: NavGroup[] = [
  {
    title: 'Getting Started',
    icon: 'RocketIcon',
    items: [
      { path: '/', label: 'Overview' },
      { path: '/installation', label: 'Installation' },
      { path: '/usage', label: 'Usage' },
      { path: '/docs/mcp', label: 'MCP', badge: 'New' },
      { path: '/docs/llms', label: 'llms.txt', badge: 'New' },
      { path: '/faq', label: 'FAQ' },
      { path: '/guides/accessibility', label: 'Accessibility' },
      { path: '/support', label: 'Support' },
      { path: '/versions', label: 'Versions' },
    ],
  },

  // Components
  {
    title: 'Components',
    icon: 'LayersIcon',
    items: [
      // Layout
      {
        path: '/components/category/layout',
        label: 'Layout',
        children: [
          { path: '/components/flex', label: 'Flex' },
          { path: '/components/grid', label: 'Grid' },
          { path: '/components/columns', label: 'Columns' },
          { path: '/components/masonry', label: 'Masonry' },
          { path: '/components/container', label: 'Container' },
          { path: '/components/box', label: 'Box' },
          { path: '/components/paper', label: 'Paper' },
          { path: '/components/divider', label: 'Divider' },
          { path: '/components/scroll-area', label: 'ScrollArea' },
          { path: '/components/resizable-panel', label: 'ResizablePanel' },
          { path: '/components/aspect-ratio', label: 'AspectRatio' },
        ],
      },
      // Page Layout
      {
        path: '/components/category/page-layout',
        label: 'Page Layout',
        children: [
          { path: '/components/app-bar', label: 'AppBar' },
          { path: '/components/app-shell', label: 'AppShell', badge: 'New' },
          { path: '/components/sidebar', label: 'Sidebar' },
          { path: '/components/page-header', label: 'PageHeader', badge: 'New' },
          { path: '/components/dock', label: 'Dock' },
        ],
      },
      // Button
      {
        path: '/components/category/button',
        label: 'Button',
        children: [
          { path: '/components/button', label: 'Button' },
          { path: '/components/button-group', label: 'ButtonGroup' },
          { path: '/components/fab', label: 'FAB' },
          { path: '/components/speed-dial', label: 'SpeedDial' },
          { path: '/components/copy-button', label: 'CopyButton' },
          { path: '/components/close-button', label: 'CloseButton' },
          { path: '/components/split-button', label: 'SplitButton' },
          { path: '/components/toggle-button', label: 'ToggleButton' },
          { path: '/components/toggle-group', label: 'ToggleGroup', badge: 'New' },
          { path: '/components/action-icon', label: 'ActionIcon' },
          { path: '/components/back-top', label: 'BackTop' },
        ],
      },
      // Input
      {
        path: '/components/category/input',
        label: 'Input',
        children: [
          { path: '/components/input', label: 'Input' },
          { path: '/components/form-field', label: 'FormField' },
          { path: '/components/form-control', label: 'FormControl', badge: 'New' },
          { path: '/components/password-input', label: 'PasswordInput' },
          { path: '/components/input-group', label: 'InputGroup' },
          { path: '/components/resizable-textarea', label: 'ResizableTextarea' },
          { path: '/components/number-input', label: 'NumberInput' },
          { path: '/components/otp-input', label: 'OTPInput' },
          { path: '/components/phone-input', label: 'PhoneInput' },
          { path: '/components/credit-input', label: 'CreditInput' },
          { path: '/components/currency-input', label: 'CurrencyInput' },
          { path: '/components/tags-input', label: 'TagsInput' },
          { path: '/components/mentions-input', label: 'MentionsInput' },
          { path: '/components/autocomplete', label: 'Autocomplete' },
        ],
      },
      // Select
      {
        path: '/components/category/select',
        label: 'Select',
        children: [
          { path: '/components/select', label: 'Select' },
          { path: '/components/tree-select', label: 'TreeSelect' },
          { path: '/components/multi-select', label: 'MultiSelect' },
          { path: '/components/navigable-select', label: 'NavigableSelect' },
          { path: '/components/cascader', label: 'Cascader' },
          { path: '/components/transfer-list', label: 'TransferList' },
        ],
      },
      // Form Controls
      {
        path: '/components/category/form-controls',
        label: 'Form Controls',
        children: [
          { path: '/components/checkbox', label: 'Checkbox' },
          { path: '/components/checkbox-card', label: 'CheckboxCard' },
          { path: '/components/radio', label: 'Radio' },
          { path: '/components/radio-card', label: 'RadioCard' },
          { path: '/components/switch', label: 'Switch' },
          { path: '/components/slider', label: 'Slider' },
          { path: '/components/slider-range', label: 'SliderRange' },
          { path: '/components/rating', label: 'Rating' },
          { path: '/components/segmented-control', label: 'SegmentedControl' },
        ],
      },
      // Pickers
      {
        path: '/components/category/pickers',
        label: 'Pickers',
        children: [
          { path: '/components/date-picker', label: 'DatePicker' },
          { path: '/components/date-range-picker', label: 'DateRangePicker' },
          { path: '/components/time-picker', label: 'TimePicker' },
          { path: '/components/color-picker', label: 'ColorPicker' },
          { path: '/components/color-swatch', label: 'ColorSwatch' },
          { path: '/components/emoji-picker', label: 'EmojiPicker' },
        ],
      },
      // Editors
      {
        path: '/components/rich-editor',
        label: 'Editors',
        children: [
          { path: '/components/rich-editor', label: 'RichEditor' },
          { path: '/components/editable', label: 'Editable' },
          { path: '/components/sign-pad', label: 'SignPad' },
        ],
      },
      { path: '/components/fieldset', label: 'Fieldset' },
      { path: '/components/form', label: 'Form' },
      { path: '/components/file-upload', label: 'FileUpload' },
      // Card
      {
        path: '/components/card',
        label: 'Card',
        children: [
          { path: '/components/card', label: 'Card' },
          { path: '/components/hover-card', label: 'Hover Card' },
          { path: '/components/glow-card', label: 'GlowCard' },
        ],
      },
      // Overlay
      {
        path: '/components/modal',
        label: 'Overlay',
        children: [
          { path: '/components/modal', label: 'Modal' },
          { path: '/components/modals-provider', label: 'ModalsProvider', badge: 'New' },
          { path: '/components/alert-dialog', label: 'AlertDialog' },
          { path: '/components/context-menu', label: 'Context Menu' },
          { path: '/components/drawer', label: 'Drawer' },
          { path: '/components/bottom-sheet', label: 'BottomSheet' },
          { path: '/components/command-palette', label: 'CommandPalette' },
          { path: '/components/spotlight', label: 'Spotlight' },
        ],
      },
      // Tooltip
      {
        path: '/components/tooltip',
        label: 'Tooltip',
        children: [
          { path: '/components/tooltip', label: 'Tooltip' },
          { path: '/components/popover', label: 'Popover' },
          { path: '/components/popconfirm', label: 'Popconfirm' },
        ],
      },
      // Feedback
      {
        path: '/components/alert',
        label: 'Feedback',
        children: [
          { path: '/components/alert', label: 'Alert' },
          { path: '/components/banner', label: 'Banner', badge: 'New' },
          { path: '/components/toast', label: 'Toast' },
          { path: '/components/snackbar', label: 'Snackbar', badge: 'New' },
          { path: '/components/notification-center', label: 'NotificationCenter' },
        ],
      },
      // Loading
      {
        path: '/components/spinner',
        label: 'Loading',
        children: [
          { path: '/components/spinner', label: 'Spinner' },
          { path: '/components/progress', label: 'Progress' },
          { path: '/components/ring-progress', label: 'RingProgress' },
          { path: '/components/skeleton', label: 'Skeleton', badge: 'New' },
          { path: '/components/card-skeleton', label: 'CardSkeleton' },
          { path: '/components/form-skeleton', label: 'FormSkeleton' },
          { path: '/components/table-skeleton', label: 'TableSkeleton' },
          { path: '/components/bear-loader', label: 'BearLoader' },
          { path: '/components/loading-overlay', label: 'LoadingOverlay' },
        ],
      },
      // Navigation
      {
        path: '/components/tabs',
        label: 'Navigation',
        children: [
          { path: '/components/tabs', label: 'Tabs' },
          { path: '/components/accordion', label: 'Accordion' },
          { path: '/components/collapsible', label: 'Collapsible' },
          { path: '/components/menu', label: 'Menu' },
          { path: '/components/dropdown', label: 'Dropdown' },
          { path: '/components/breadcrumbs', label: 'Breadcrumbs' },
          { path: '/components/anchor', label: 'Anchor' },
          { path: '/components/stepper', label: 'Stepper' },
          { path: '/components/bottom-navigation', label: 'BottomNavigation' },
          { path: '/components/active-bar', label: 'ActiveBar' },
          { path: '/components/page-nav', label: 'PageNav' },
        ],
      },
      // Typography
      {
        path: '/components/typography',
        label: 'Typography',
        children: [
          { path: '/components/typography', label: 'Typography' },
          { path: '/components/code-block', label: 'CodeBlock' },
          { path: '/components/blockquote', label: 'Blockquote' },
          { path: '/components/spoiler', label: 'Spoiler' },
          { path: '/components/kbd', label: 'Kbd' },
          { path: '/components/em', label: 'Em' },
          { path: '/components/highlight', label: 'Highlight' },
          { path: '/components/mark', label: 'Mark' },
          { path: '/components/gradient-text', label: 'GradientText' },
          { path: '/components/typewriter', label: 'Typewriter' },
        ],
      },
      // Avatar / Identity
      {
        path: '/components/stack',
        label: 'New in 1.3.8',
        children: [
          { path: '/components/stack', label: 'Stack', badge: 'New' },
          { path: '/components/label', label: 'Label', badge: 'New' },
          { path: '/components/meter', label: 'Meter', badge: 'New' },
          { path: '/components/no-ssr', label: 'NoSsr', badge: 'New' },
          { path: '/components/click-away-listener', label: 'ClickAwayListener', badge: 'New' },
          { path: '/components/toolbar', label: 'Toolbar', badge: 'New' },
          { path: '/components/table', label: 'Table', badge: 'New' },
          { path: '/components/overflow-list', label: 'OverflowList', badge: 'New' },
          { path: '/components/splitter', label: 'Splitter', badge: 'New' },
          { path: '/components/menubar', label: 'Menubar', badge: 'New' },
          { path: '/components/scatter-chart', label: 'ScatterChart', badge: 'New' },
          { path: '/components/treemap-chart', label: 'TreemapChart', badge: 'New' },
          { path: '/components/month-picker', label: 'MonthPicker', badge: 'New' },
          { path: '/components/week-picker', label: 'WeekPicker', badge: 'New' },
          { path: '/components/date-time-picker', label: 'DateTimePicker', badge: 'New' },
        ],
      },
      {
        path: '/components/avatar',
        label: 'Avatar & Identity',
        children: [
          { path: '/components/avatar', label: 'Avatar' },
          { path: '/components/badge', label: 'Badge' },
          { path: '/components/theme-icon', label: 'ThemeIcon' },
          { path: '/components/indicator', label: 'Indicator' },
          { path: '/components/chip', label: 'Chip' },
          { path: '/components/chip-group', label: 'ChipGroup', badge: 'New' },
          { path: '/components/backdrop', label: 'Backdrop', badge: 'New' },
          { path: '/components/biometric', label: 'Biometric' },
        ],
      },
      // Data
      {
        path: '/components/data-table',
        label: 'Data Display',
        children: [
          { path: '/components/data-table', label: 'DataTable' },
          { path: '/components/list', label: 'List' },
          { path: '/components/tree-view', label: 'TreeView' },
          { path: '/components/file-tree', label: 'FileTree' },
          { path: '/components/virtual-list', label: 'VirtualList' },
          { path: '/components/infinite-scroll', label: 'InfiniteScroll' },
          { path: '/components/kanban', label: 'Kanban' },
          { path: '/components/descriptions', label: 'Descriptions' },
          { path: '/components/number-formatter', label: 'NumberFormatter' },
          { path: '/components/stat-card', label: 'StatCard' },
          { path: '/components/activity-item', label: 'ActivityItem' },
        ],
      },
      // Misc
      { path: '/components/calendar', label: 'Calendar' },
      { path: '/components/empty-state', label: 'EmptyState' },
      { path: '/components/result', label: 'Result' },
      { path: '/components/pagination', label: 'Pagination' },
      { path: '/components/statistic', label: 'Statistic' },
      { path: '/components/timeline', label: 'Timeline' },
      { path: '/components/link', label: 'Link' },
      { path: '/components/image', label: 'Image' },
    ],
  },

  // Advanced
  {
    title: 'Advanced',
    icon: 'ZapIcon',
    items: [
      {
        path: '/components/map',
        label: 'Media',
        children: [
          { path: '/components/map', label: 'Map' },
          { path: '/components/image-gallery', label: 'ImageGallery' },
          { path: '/components/media-player', label: 'MediaPlayer' },
          { path: '/components/image-annotation', label: 'ImageAnnotation' },
          { path: '/components/code-editor', label: 'CodeEditor' },
          { path: '/components/cropper', label: 'Cropper' },
          { path: '/components/carousel', label: 'Carousel' },
        ],
      },
      {
        path: '/components/transition',
        label: 'Animation',
        children: [
          { path: '/components/transition', label: 'Transition' },
          { path: '/components/animated-counter', label: 'AnimatedCounter' },
          { path: '/components/marquee', label: 'Marquee' },
          { path: '/components/confetti', label: 'Confetti' },
          { path: '/components/countdown-timer', label: 'CountdownTimer' },
        ],
      },
      {
        path: '/components/watermark',
        label: 'Utility',
        children: [
          { path: '/components/watermark', label: 'Watermark' },
          { path: '/components/overlay', label: 'Overlay' },
          { path: '/components/affix', label: 'Affix' },
          { path: '/components/qr-code', label: 'QRCode' },
          { path: '/components/tour', label: 'Tour' },
        ],
      },
      {
        path: '/components/json-viewer',
        label: 'Developer',
        children: [
          { path: '/components/json-viewer', label: 'JsonViewer' },
          { path: '/components/diff-viewer', label: 'DiffViewer' },
          { path: '/components/diff-squares', label: 'DiffSquares' },
          { path: '/components/terminal', label: 'Terminal' },
          { path: '/components/props-playground', label: 'PropsPlayground' },
        ],
      },
      {
        path: '/components/chat',
        label: 'Chat',
        children: [
          { path: '/components/chat', label: 'Chat', badge: 'New' },
          { path: '/components/chat-bubble', label: 'ChatBubble' },
          { path: '/components/floating-chat', label: 'FloatingChat' },
          { path: '/components/message-list', label: 'MessageList' },
          { path: '/components/ai-chat', label: 'AI chat kit', badge: 'New' },
          { path: '/components/prompt-composer', label: 'PromptComposer' },
          { path: '/components/prompt-suggestions', label: 'PromptSuggestions' },
          { path: '/components/streaming-message', label: 'StreamingMessage' },
          { path: '/components/thinking-block', label: 'ThinkingBlock' },
          { path: '/components/message-actions', label: 'MessageActions' },
          { path: '/components/chat-error', label: 'ChatError' },
          { path: '/components/tool-call', label: 'ToolCall' },
          { path: '/components/citation-list', label: 'CitationList' },
          { path: '/components/approval-card', label: 'ApprovalCard' },
          { path: '/components/model-select', label: 'ModelSelect' },
          { path: '/components/context-meter', label: 'ContextMeter' },
          { path: '/components/artifact-card', label: 'ArtifactCard' },
          { path: '/components/theme-switcher', label: 'ThemeSwitcher', badge: 'New' },
        ],
      },
    ],
  },

  // Charts
  {
    title: 'Charts',
    icon: 'BarChartIcon',
    items: [
      {
        path: '/components/chart',
        label: 'Chart',
        children: [
          { path: '/components/bar-chart', label: 'Bar' },
          { path: '/components/stacked-chart', label: 'Stacked' },
          { path: '/components/line-chart', label: 'Line' },
          { path: '/components/area-chart', label: 'Area' },
          { path: '/components/pie-chart', label: 'Pie' },
          { path: '/components/polar-chart', label: 'Polar area' },
          { path: '/components/donut-chart', label: 'Donut' },
          { path: '/components/radar-chart', label: 'Radar' },
          { path: '/components/funnel-chart', label: 'Funnel' },
        ],
      },
      { path: '/components/sparkline', label: 'Sparkline' },
      { path: '/components/gauge', label: 'Gauge' },
      { path: '/components/heatmap', label: 'Heatmap' },
      { path: '/components/timeline-chart', label: 'TimelineChart' },
      { path: '/components/tag-cloud', label: 'TagCloud' },
    ],
  },

  // Component API
  {
    title: 'Component APIs',
    icon: 'CodeIcon',
    items: [
      { path: '/api/overview', label: 'Overview' },
      {
        path: '/api/inputs',
        label: 'Inputs',
        children: [
          { path: '/api/input', label: 'Input API' },
          { path: '/api/form-field', label: 'FormField API' },
          { path: '/api/password-input', label: 'PasswordInput API' },
          { path: '/api/select', label: 'Select API' },
          { path: '/api/checkbox', label: 'Checkbox API' },
          { path: '/api/switch', label: 'Switch API' },
          { path: '/api/slider', label: 'Slider API' },
        ],
      },
      {
        path: '/api/display',
        label: 'Display',
        children: [
          { path: '/api/button', label: 'Button API' },
          { path: '/api/typography', label: 'Typography API' },
          { path: '/api/card', label: 'Card API' },
          { path: '/api/avatar', label: 'Avatar API' },
          { path: '/api/badge', label: 'Badge API' },
          { path: '/api/alert', label: 'Alert API' },
        ],
      },
      {
        path: '/api/layout',
        label: 'Layout',
        children: [
          { path: '/api/grid', label: 'Grid API' },
          { path: '/api/flex', label: 'Flex API' },
          { path: '/api/container', label: 'Container API' },
          { path: '/api/app-bar', label: 'AppBar API' },
          { path: '/api/sidebar', label: 'Sidebar API' },
        ],
      },
      {
        path: '/api/overlay',
        label: 'Overlay',
        children: [
          { path: '/api/modal', label: 'Modal API' },
          { path: '/api/drawer', label: 'Drawer API' },
          { path: '/api/tooltip', label: 'Tooltip API' },
          { path: '/api/alert-dialog', label: 'AlertDialog API' },
        ],
      },
    ],
  },

  // Theming & Customization
  {
    title: 'Customization',
    icon: 'TuneIcon',
    items: [
      { path: '/customization/overview', label: 'How to customize' },
      { path: '/customization/overriding-structure', label: 'Overriding component structure' },
      { path: '/customization/dark-mode', label: 'Dark mode' },
      { path: '/customization/color', label: 'Color' },
      { path: '/customization/rtl', label: 'Right-to-left' },
      { path: '/customization/shadow-dom', label: 'Shadow DOM' },
    ],
  },
  {
    title: 'Theme',
    icon: 'PaletteIcon',
    items: [
      { path: '/theme/default', label: 'Default theme viewer' },
      { path: '/theming', label: 'Customizing the theme' },
      { path: '/customization/custom-components', label: 'Creating themed components' },
      { path: '/theme/components', label: 'Components' },
    ],
  },
  {
    title: 'Tokens',
    icon: 'GridIcon',
    items: [
      { path: '/customization/palette', label: 'Palette' },
      { path: '/customization/typography', label: 'Typography' },
      { path: '/customization/spacing', label: 'Spacing' },
      { path: '/customization/shape', label: 'Shape' },
      { path: '/customization/breakpoints', label: 'Breakpoints' },
      { path: '/customization/focus-visible', label: 'Focus visible' },
      { path: '/customization/z-index', label: 'z-index' },
      { path: '/customization/transitions', label: 'Transitions' },
    ],
  },
  {
    title: 'CSS variables',
    icon: 'CssIcon',
    items: [
      { path: '/customization/css-variables', label: 'Overview' },
      { path: '/customization/css-variables/usage', label: 'Basic usage' },
      { path: '/customization/css-variables/native-color', label: 'Native color' },
      { path: '/customization/css-variables/advanced', label: 'Advanced configuration' },
    ],
  },
  {
    title: 'Styles',
    icon: 'StyleIcon',
    items: [
      { path: '/styles/cascade-layers', label: 'Cascade layers' },
    ],
  },
  {
    title: 'More',
    icon: 'BookOpenIcon',
    items: [
      { path: '/showcase', label: 'Showcase' },
      { path: '/roadmap', label: 'Roadmap' },
      { path: '/vision', label: 'Vision' },
      { path: '/changelog', label: 'Changelog' },
      { path: '/whats-new', label: "What's New", badge: 'New' },
      { path: '/pricing', label: 'Premium', badge: '$9' },
      { path: '/about', label: 'About us' },
      { path: '/blog', label: 'Blog' },
      { path: '/skills', label: 'Skills', badge: 'New' },
      { path: '/docs/forms', label: 'Forms' },
      { path: '/docs/cli', label: 'CLI' },
      { path: '/docs/package-imports', label: 'Package Imports' },
      { path: '/docs/javascript', label: 'JavaScript' },
      { path: '/docs/nextjs', label: 'Next.js' },
      { path: '/typescript', label: 'TypeScript' },
      { path: '/icons', label: 'Icons', badge: 'icons' },
      { path: '/libraries', label: 'Libraries', badge: '1.3.8' },
      { path: '/docs/directory', label: 'Registry Directory' },
      { path: '/docs/registry/github', label: 'GitHub Registry' },
      { path: '/guides/responsive-ui', label: 'Responsive UI' },
      { path: '/guides/minimize-bundle', label: 'Minimize Bundle Size' },
      { path: '/guides/server-rendering', label: 'Server Rendering' },
      {
        path: '/templates',
        label: 'Templates',
        badge: 'New',
        children: [
          { path: '/templates/dashboard', label: 'Dashboard kit', badge: 'New' },
          { path: '/templates/form', label: 'Form kit', badge: 'New' },
          { path: '/templates/auth', label: 'Auth kit', badge: 'New' },
        ],
      },
    ],
  },

  // Hooks
  {
    title: 'Hooks',
    icon: 'AnchorIcon',
    items: [
      { path: '/hooks', label: 'Overview' },
      { path: '/hooks/use-media-query', label: 'useMediaQuery' },
      { path: '/hooks/use-clipboard', label: 'useClipboard' },
      { path: '/hooks/use-debounce', label: 'useDebounce' },
      { path: '/hooks/use-throttle', label: 'useThrottle' },
      { path: '/hooks/use-local-storage', label: 'useLocalStorage' },
      { path: '/hooks/use-key-press', label: 'useKeyPress' },
      { path: '/hooks/use-intersection-observer', label: 'useIntersectionObserver' },
      { path: '/hooks/use-drag-drop', label: 'useDragDrop' },
      { path: '/hooks/use-lazy-load', label: 'useLazyLoad' },
      { path: '/hooks/use-bounce', label: 'useBounce' },
      { path: '/hooks/use-float', label: 'useFloat' },
      { path: '/hooks/use-parallax', label: 'useParallax' },
      { path: '/hooks/use-pulse', label: 'usePulse' },
      { path: '/hooks/use-shake', label: 'useShake' },
      { path: '/hooks/use-slide', label: 'useSlide' },
      { path: '/hooks/use-online', label: 'useOnline' },
      { path: '/hooks/use-idle', label: 'useIdle' },
      { path: '/hooks/use-long-press', label: 'useLongPress' },
      { path: '/hooks/use-websocket', label: 'useWebSocket' },
      { path: '/hooks/use-page-visibility', label: 'usePageVisibility' },
    ],
  },

  // Store
  {
    title: 'Store',
    icon: 'ShoppingBagIcon',
    items: [
      { path: '/store', label: 'Templates & Themes' },
    ],
  },
];

export const VERSIONS = [
  { value: '1.3.8', label: 'v1.3.8 (current)' },
  { value: '1.3.7', label: 'v1.3.7' },
  { value: '1.3.6', label: 'v1.3.6' },
  { value: '1.3.5', label: 'v1.3.5' },
  { value: '1.3', label: 'v1.3' },
  { value: '1.2', label: 'v1.2' },
  { value: '1.1', label: 'v1.1' },
  { value: '1.0', label: 'v1.0' },
  { value: '1.3.4', label: 'v1.3.4' },
  { value: '1.3.3', label: 'v1.3.3' },
  { value: '1.3.2', label: 'v1.3.2' },
  { value: '1.3.1', label: 'v1.3.1' },
  { value: '1.3.0', label: 'v1.3.0' },
  { value: '1.2.9', label: 'v1.2.9' },
  { value: '1.2.8', label: 'v1.2.8' },
  { value: '1.2.7', label: 'v1.2.7' },
  { value: '1.2.6', label: 'v1.2.6' },
  { value: '1.2.5', label: 'v1.2.5' },
  { value: '1.2.4', label: 'v1.2.4' },
  { value: '1.2.3', label: 'v1.2.3' },
  { value: '1.2.2', label: 'v1.2.2' },
  { value: '1.2.1', label: 'v1.2.1' },
  { value: '1.2.0', label: 'v1.2.0' },
  { value: '1.1.9', label: 'v1.1.9' },
  { value: '1.1.5', label: 'v1.1.5' },
  { value: '1.1.4', label: 'v1.1.4' },
  { value: '1.1.3', label: 'v1.1.3' },
  { value: '1.1.2', label: 'v1.1.2' },
  { value: '1.1.1', label: 'v1.1.1' },
  { value: '1.0.9', label: 'v1.0.9' },
  { value: '1.0.8', label: 'v1.0.8' },
  { value: '1.0.7', label: 'v1.0.7' },
  { value: '1.0.6', label: 'v1.0.6' },
  { value: '1.0.5', label: 'v1.0.5' },
  { value: '1.0.4', label: 'v1.0.4' },
  { value: '1.0.3', label: 'v1.0.3' },
  { value: '1.0.2', label: 'v1.0.2' },
  { value: '1.0.0', label: 'v1.0.0' },
];

/** Editor + site-wide theme presets */
export interface ThemePreset {
  id: string;
  name: string;
  dark: boolean;
  primary: string;
  colors: {
    bg: string;
    text: string;
    keyword: string;
    string: string;
    comment: string;
    function: string;
    number: string;
    operator: string;
    lineNumber: string;
    selection: string;
  };
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'bear',
    name: 'Bear',
    dark: true,
    primary: '#cba6f7',
    colors: {
      bg: '#1e1e2e', text: '#cdd6f4', keyword: '#cba6f7', string: '#a6e3a1',
      comment: '#6c7086', function: '#89b4fa', number: '#fab387', operator: '#89dceb',
      lineNumber: '#585b70', selection: '#45475a',
    },
  },
  {
    id: 'bear-light',
    name: 'Bear Light',
    dark: false,
    primary: '#ec4899',
    colors: {
      bg: '#eff1f5', text: '#4c4f69', keyword: '#8839ef', string: '#40a02b',
      comment: '#9ca0b0', function: '#1e66f5', number: '#fe640b', operator: '#179299',
      lineNumber: '#9ca0b0', selection: '#ccd0da',
    },
  },
  {
    id: 'dracula',
    name: 'Dracula',
    dark: true,
    primary: '#ff79c6',
    colors: {
      bg: '#282a36', text: '#f8f8f2', keyword: '#ff79c6', string: '#f1fa8c',
      comment: '#6272a4', function: '#50fa7b', number: '#bd93f9', operator: '#ff79c6',
      lineNumber: '#6272a4', selection: '#44475a',
    },
  },
  {
    id: 'atom',
    name: 'Atom One Dark',
    dark: true,
    primary: '#61afef',
    colors: {
      bg: '#282c34', text: '#abb2bf', keyword: '#c678dd', string: '#98c379',
      comment: '#5c6370', function: '#61afef', number: '#d19a66', operator: '#56b6c2',
      lineNumber: '#4b5263', selection: '#3e4451',
    },
  },
  {
    id: 'sublime',
    name: 'Sublime',
    dark: true,
    primary: '#f92672',
    colors: {
      bg: '#272822', text: '#f8f8f2', keyword: '#f92672', string: '#e6db74',
      comment: '#75715e', function: '#a6e22e', number: '#ae81ff', operator: '#f92672',
      lineNumber: '#75715e', selection: '#49483e',
    },
  },
  {
    id: 'webstorm',
    name: 'WebStorm',
    dark: true,
    primary: '#cc7832',
    colors: {
      bg: '#2b2b2b', text: '#a9b7c6', keyword: '#cc7832', string: '#6a8759',
      comment: '#808080', function: '#ffc66d', number: '#6897bb', operator: '#cc7832',
      lineNumber: '#606366', selection: '#214283',
    },
  },
];

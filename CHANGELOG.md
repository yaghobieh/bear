# Changelog

All notable changes to Bear UI will be documented in this file.

## [1.3.8] - 2026-12-01

### Added

- **Stack** one-dimensional flex layout with spacing and dividers.
- **Label** form label with required indicator.
- **Meter** scalar gauge with low, high and optimum ranges.
- **NoSsr** client-only rendering with a fallback.
- **ClickAwayListener** outside click and tap detection.
- **Toolbar and ToolbarSeparator** grouped controls with arrow-key navigation.
- **Table, TableHead, TableBody, TableRow, TableCell** composable semantic table.
- **OverflowList** shows the items that fit and renders the rest through a callback.
- **Splitter and SplitterPanel** resizable panels with pointer and keyboard resizing.
- **Menubar** desktop-style menu bar with keyboard support.
- **MonthPicker, WeekPicker, DateTimePicker** month, week, and date-time selection.
- **ScatterChart, TreemapChart** new SVG chart types.

### Changed

- **Tabs** new orientation prop (horizontal or vertical) and arrow, Home and End key navigation in the tab list.
- **DataTable** selectable, selectedKeys, onSelectionChange and translations add a checkbox column with select all.

### Migration

No breaking changes. New components are additive exports from `@forgedevstack/bear`.

## [1.3.7] - 2026-11-05

### Fixed

- **LoadingOverlay** — `overlayOpacity` and blur sit on the backdrop. The spinner and label stay fully visible.
- **ActiveBar** — the default selected item uses the theme primary color.
- **Alert** — standard and dark colors use Bear theme tokens (`--bear-success-*`, `--bear-info-*`, `--bear-warning-*`, `--bear-danger-*`).
- **Focus trap** — Menu, Dropdown, Popover, ContextMenu, and Spotlight trap Tab and restore focus. Tooltip and HoverCard stay open to the page.
- **Map** — a marker with `draggable` reports the new latitude and longitude through `onMarkerDrag`.

### Added

- **Charts** — `series` on line and area charts draws more than one line on a shared scale.
- **bear-blocks** — `ListBlock` joins `DashboardBlock`.

## [1.3.6] - 2026-10-25

### Added

- **bear_flutter** — Flutter widgets on the Bear tokens: button, text field, card, app bar, list, dialog, and bottom sheet. Free.
- **@forgedevstack/bear-grid** — column pin, row grouping, and Excel export. A missing license key shows a watermark. Sort and the sticky header stay on the free DataTable.
- **@forgedevstack/bear-blocks** — free `DashboardBlock`.
- **Pricing** — Core and Flutter stay free. Pro is $9 a year for now. Pay, and the license key is emailed to you.
- **Ask Bear** — the question includes the current page, the thread stays on that route, and Run opens the sandbox.
- **Icons** — the home page and the libraries list feature `@forgedevstack/bear-icons`. Core still renders without that package.

### Migration

- Existing `@forgedevstack/bear` imports keep working. DataTable is unchanged.

## [1.3.5] - 2026-10-17

### Added

- **Bear X packages** — `@forgedevstack/bear-x-charts`, `@forgedevstack/bear-x-ai`, and `@forgedevstack/bear-x-code`. Tree stays in Core. The packages re-export the current components and are linked locally from the portal.
- **Separate libraries** — `@forgedevstack/bear-map` and `@forgedevstack/kanban`.
- **Portal** — `/libraries` catalog, CLI docs, Storybook package entry, and sandbox package names.

### Migration

- Existing imports from `@forgedevstack/bear` keep working.
- MediaPlayer stays `@forgedevstack/torch`. RichEditor stays Ink. `@forgedevstack/grid-table` keeps its name.

## [1.3.4] - 2026-09-22

### Added

- **`ToggleGroup` & `ToggleGroupItem`** — New component inspired by modern design systems (MUI / Radix / shadcn). Supports single selection (`type="single"`, segmented control pattern) and multiple selection (`type="multiple"`, toolbar pattern) with full WAI-ARIA roving tabindex keyboard navigation, auto/manual orientation, sizes (`sm`, `md`, `lg`), and variants (`default`, `outline`).
- **`useFocusTrap`** — New centralized accessible focus management hook with loop navigation, auto-focus on first focusable target, outside-click suppression, and automatic focus restoration upon unmount.
- **`EmptyState`** — Extended presets: added `'no-data'`, `'404'`, `'offline'`, and `'filter-empty'` with smart fallback titles and descriptions so `title` is now optional.
- **`@bear-icons` Expansion** — Added brand mascot icons: `BearIcon`, `LotsoIcon`, `BearFaceIcon`, and `PawIcon`.
- **Lotso Brand Redesign** — Modernized brand identity with rich Lotso pink/magenta vectors (`#db2777`), cream strawberry snout (`#fed7aa`), refreshed `bear-icon.svg`, crisp `bear-favicon.svg`, and bouncy `BearLoader`.
- **Interactive Bear Video Showcase** — Dedicated interactive video player preview container in portal featuring chapter navigation, progress scrubber, and live component highlights.

### Fixed

- **FORGE-134 (#85)**: Overlay motion parity — Standardized `openEffect`, `closeEffect`, and compound `effect={{ open, close }}` across `Modal`, `Menu`, `Popover`, `Tooltip`, and `HoverCard` via `resolveOverlayEffects`.
- **FORGE-135 (#84)**: Focus trap & restoration parity — Standardized active focus trapping and focus return across `Modal`, `Drawer`, `AlertDialog`, `CommandPalette`, and `BottomSheet` using `useFocusTrap`.
- **FORGE-133 (#82)**: Density parity — Standardized `compact`, `normal`, and `comfortable` density modes across `Select` (input height, option padding), `ChipGroup` (gap and chip sizing), and `AppBar`.
- **FORGE-155 (#86)**: Cleaned up leftover `useBearId` references and aligned hook usage across all atomic components.
- **FORGE-138 (#83)**: Comprehensive PropsTable coverage and live examples added to portal for all new components.

### Portal

- New documentation and interactive playgrounds for `ToggleGroup`.
- Modernized homepage with updated stats: **190+** Components, **550+** Icons, **25+** Hooks, and **35k+** lines of code.
- Added CLI quickstart: `npx @forgedevstack/bear init`.
- Storybook updated with `ToggleGroup.stories.tsx`.
- Updated Sandbox and meta tags for release 1.3.4.

## [1.3.3] - 2026-09-12

### Added

- **`@forgedevstack/bear-icons` 1.0.2** — `StorybookIcon`, `SandboxIcon`, and `ComponentsIcon`.
- **AI chat kit** — `PromptComposer`, `StreamingMessage`, `ThinkingBlock`, `PromptSuggestions`, `MessageActions`, `ChatError`, `ToolCall`, `CitationList`, `ApprovalCard`, `ModelSelect`, `ContextMeter`, `ArtifactCard`, and public `ChatBubble`.
- **Chat / FloatingChat** — tokenized `Bear-Chat` surfaces, stick-to-bottom only when already at the bottom, live region for streaming, attach/stop, prompt suggestions, and `useBearId`.
- **Drawer** — `variant="temporary" | "persistent" | "permanent"` (backdrop overlay, overlay without backdrop, in-flow panel).
- **ThemeSwitcher** plus `BearProvider` `colorScheme` (`light` | `dark` | `system`) and `reducedMotion`.
- **EmptyState** — `preset="empty" | "search" | "inbox" | "error"`.

### Fixed

- **Select** — chevron and check chrome no longer import `@forgedevstack/bear-icons`, so `--omit=optional` does not break the field (GH #80).
- **PasswordInput / Modal / RichEditor** — icon imports stay on `@forgedevstack/bear-icons/*` instead of a rewritten `dist/node_modules/...` path that Storybook and the portal could not resolve.
- **Chat** — no longer force-scrolls on every message; `isLoading` vs `isTyping` is documented in props.
- **Chart** — grow animations used `height`/`width` with `forwards`, which left bars and funnel steps at zero size after the first frame. Motion now scales from the baseline. Line gradients use unique ids. Empty pie/radar data no longer paints `NaN` paths. Chart `type` defaults to `bar`.
- **ChatError** — dark mode uses mixed danger surfaces and `--bear-danger-200` so the banner stays readable.
- **FormSkeleton / Skeleton** — placeholders use Bear skeleton paint instead of unscoped Tailwind `bg-gray-*`, so bars actually show.
- **PromptSuggestions** — `selectedId` highlights the chosen chip; docs demo fills `PromptComposer`.
- **MessageActions** — docs demo runs copy / retry / good / bad instead of no-ops.

### Portal

- Version **1.3.3** docs for Chat, the AI chat kit, PromptComposer, StreamingMessage, ThinkingBlock, ThemeSwitcher, and Drawer variants.
- **Component catalog** — searchable `/components` grid with category chips and live previews.
- **Storybook** — real Storybook (`portal/.storybook`) with Brand (logo + every color token) and a story for every catalog component. Dev runs on port 6006; Vercel serves `/storybook/`.
- **Sandbox** — docs and topbar open a real [CodeSandbox](https://codesandbox.io/) project for the current component. There is no in-portal sandbox page.
- Docs pages for ChatBubble, PromptSuggestions, MessageActions, ChatError, ToolCall, CitationList, ApprovalCard, ModelSelect, ContextMeter, ArtifactCard, CardSkeleton, FormSkeleton, TableSkeleton, StatCard, and ActivityItem.
- Chart docs cover radar and funnel; those views have their own nav entries.

## [1.3.2] - 2026-08-28

### Added

- **`@forgedevstack/bear-icons`** — icons live in an optional dependency. Default `npm install @forgedevstack/bear` still installs icons. Skip them with `npm install @forgedevstack/bear --omit=optional` (Yarn `--ignore-optional`, pnpm `--no-optional`). Install icons alone with `npm install @forgedevstack/bear-icons`.
- **Drawer** — `openEffect`, `closeEffect`, and `effect={{ open, close }}` (`none` | `fade` | `slide-down` | `scale`), same motion set as Select (FORGE-128).
- **Chart** — types `radar`, `funnel`, `stacked`; pie `pieView="half" | "rose"`; `explodeIndex`; line `stepped`.
- **Gauge** — `variant="linear" | "ring"`.
- **Sparkline** — `variant="bars"`, `showLastPoint`.
- **Heatmap** — `cellShape="circle"`.
- **TimelineChart** — `variant="points"`.
- **RingProgress** — `variant="half"`.

### Fixed

- **Drawer** — right-side panel stays on the right and slides out to the right; close control sits on the inner edge (FORGE-126, GH #72). Overlay CSS no longer forces `position: relative` on the panel.

### Changed

- **`@forgedevstack/bear-icons`** moved from `dependencies` to `optionalDependencies`. npm has no `--no-icons` flag — use `--omit=optional` so the icon package is not installed. Do not import icons from Bear after a no-icons install.

## [1.3.1] - 2026-08-23

### Added

- **`openEffect`**, **`closeEffect`**, and **`effect={{ open, close }}`** on DatePicker, DateRangePicker, TimePicker, Select, Dropdown, and Calendar — `slide-down` (default), `fade`, `scale`, or `none`. Close can differ from open.
- **`useFixedAnchorPosition`** — shared fixed coords from the trigger, with scroll/resize listeners.

### Fixed

- **DatePicker** — calendar stays on the input while the page or drawer scrolls (FORGE-117, GH #65).
- **TimePicker** — dropdown portals above cards and drawers (FORGE-118, GH #64).
- **Select / Dropdown** — menus no longer flash from the top-left before the first layout (FORGE-120).
- **GradientText** — clip after `backgroundImage` so letters show; the `background` shorthand no longer wipes the clip (FORGE-115, GH #63).
- **SegmentedControl** — selected chip is visible in light and dark (no ghost Button inline override).
- **RichEditor** — heading and color menus portal above the textarea; toolbar tooltips on hover; signature control opens SignPad.
- **SignPad** — X mark and baseline sit above the canvas.

### Changed

- **Code review** — Rating, ResizablePanel, ResizableTextarea, Result, RingProgress, ScrollArea, SegmentedControl, RichEditor, TreeSelect, TreeView, and Typography aligned with Bear gates (const/types split, named hooks, Bear icons, no inline layout style).

## [1.3.0] - 2026-08-19

### Added

- **ModalsProvider** — `useModals()` `open` / `confirm` / `close` / `closeAll` without local `isOpen` state; stack-safe z-index and focus restore (FORGE-9).

### Fixed

- **Modal / Drawer** — nested Backdrop is `position: absolute` at z-index 0; the panel uses inline z-index 1 inside an isolated stacking context so `backdrop-filter` no longer blurs the dialog (FORGE-84, FORGE-85).
- **Toast / Snackbar** — shipped surface CSS (no unshipped color utilities); Snackbar uses `--bear-bg-tertiary` and secondary description text in dark mode (FORGE-86).
- **SignPad** — restored mouse and touch drawing; overlay chrome cannot steal pointers; resize/theme no longer wipe the signature (FORGE-87).

## [1.2.9] - 2026-08-14

### Fixed

- **`StatCard`** — replaced bare Tailwind utilities with `bear-*` prefixed classes + `Bear-StatCard` BEM so gradients/layout ship in the library CSS (dashboard kit light mode).
- **`Stepper`** — active/pending indicators use `bear-bg-primary-*` / dual-mode tokens so step numbers stay readable in light mode.

### Portal

- Dashboard + form kits: PropsTable sections; dashboard StatCards use distinct colors; form Stepper is clickable.
- **RichEditor** companion banner linking to Ink (`inkforgejs.com` + npm).
- **Calendar** companion banner linking to Forge Calendar (`forgecalendar.com` + npm).

## [1.2.8] - 2026-08-08

### Added

- **`AppShell`** — app chrome layout with header, navbar, main, optional aside/footer, collapsible navbar, and sticky header/footer options.
- **`Banner`** — full-width announcement strip with severity, sticky/static position, dismissible, action slot, and shared live-region a11y.
- **Portal** — `/components/app-shell` and `/components/banner` docs pages.

---

## [1.2.7] - 2026-08-01

### Added

- **`PageHeader`** — title / description / actions block for app shells and portal templates.
- **`useBreakpoint`** — named breakpoint state (`isSmUp`…`is2xlUp`, `isMobile` / `isTablet` / `isDesktop`) from BearProvider breakpoints.
- **DOM ids** — `Bear-{PascalCaseComponent}-{alphanumeric}` format (e.g. `Bear-Button-a48293100123`); wired across public component roots.
- **Live-region utils** — `getBearAriaLive` / `getBearAriaRole` / `getBearLiveRegionProps` shared by Toast and Snackbar.
- **Backdrop** — `transitionDuration` + `keepMounted`; Modal and Drawer compose Backdrop for shared scrims.
- **MessageList** — public `overscan` prop + scroll anchoring when prepending history while virtualized.
- **ChipGroup** — `size` presets, optional overflow menu, `onDeleteAll`.
- **Select** — `required` + FormControl context parity on native and custom paths.
- **Portal Phase 7 kits** — dashboard / multi-step form / auth template pages (EN + ES).
- **CI smoke** — RTL `dir` check + Toast `aria-live` / role assertions.

### Changed

- **Density** — Button, Input, Chip, and Tabs honor BearProvider `density="compact"` (local `size` / `compact` still win).
- **EmptyState** — dual-mode theme tokens (no zinc-only card surfaces).
- **Autocomplete** — listbox/input overlay tokens for light + dark.
- **Snackbar** — optional `severity` drives shared live-region politeness.

### Fixed

- Autocomplete / Dropdown light-mode overlay readability (theme audit).
- Modal / Drawer title ids scoped to generated Bear ids.

### Migration

- Prefer `Bear-Button-a…` style ids from `useBearId`; underscore snake_case ids are no longer generated.
- Opt into ChipGroup overflow menus with `overflowMenu` / `onDeleteAll`.
- Use Backdrop for shared scrims; Modal/Drawer already do.

---

## [1.2.6] - 2026-07-24

### Added

- **`Backdrop`** — scrim overlay with `open`, `invisible`, `blur`, and `zIndex` for modals/loaders.
- **`ChipGroup`** — chip layout helper with `max` overflow count (`+N`) for avatar/tag groups.
- **AppBar** — `dense`, `disableGutters`, `enableColorOnDark`; densifies from BearProvider `density` when `dense` is omitted.
- **Select** — implemented `native`, `displayEmpty`, and `renderValue` (types were already public in 1.2.4).
- **MessageList `virtualized`** — windowed rendering for long conversations (auto above threshold); API otherwise unchanged.
- **Progress `bufferValue` / `label`** — determinate buffer track and customizable outside label.
- **ListItem `secondaryAction`** — trailing action that stops row click propagation.
- **Portal** — category landing routes (`/components/category/:slug`), sticky 1.2.6 top banner, search history (already wired) marked complete in Roadmap Phase 6.
- **Playwright smoke suite** — `BEAR_E2E_SMOKE=1` critical-path e2e; Chromium install documented for sanity.

### Changed

- **Toast** — `aria-live` / `role` by severity (`polite`/`status` vs `assertive`/`alert`); dismiss does not announce removals.
- **RTL** — `useBearDirection` wired into Drawer side mirroring, Input adornment logical borders, Stepper horizontal flow, Breadcrumbs separators.
- **BottomNavigation / Chip** — dual-mode (light + dark) surface and text tokens.
- **Portal top line / AppBar strip** — v1.2.6 announcement banner, version badge, alerts, and version popup feature list (includes AppBar dense).

### Fixed

- Theme audit: BottomNavigation and Chip were dark-leaning in light mode; PropsPlayground preview surface dual-mode.
- Playwright sanity infra: webServer builds Bear before portal e2e; smoke path no longer reports 0/275 from missing Chromium alone.

### Migration

- Prefer `Select` `native` / `displayEmpty` / `renderValue` instead of custom wrappers.
- Opt into MessageList virtualization with `virtualized` or rely on auto threshold for large histories.
- Use `Backdrop` for shared scrims instead of one-off fixed overlays.

---

## [1.2.5] - 2026-07-12

### Added

- **`MessageList`** — chat message list with consecutive-author grouping (`groupWindowMs`), day separators, auto-scroll-to-bottom, and a "new messages" affordance when scrolled up. Theme-token styling for light and dark mode. Not virtualized yet — virtualization for very long conversations is planned as future work.
- **Toast `pauseOnHover`** — pause the auto-dismiss timer while a toast is hovered (remaining time is preserved).
- **ToastProvider `maxToasts`** — cap the number of visible stacked toasts; `ToastProviderProps` exported.
- **MentionsInput `multiline` / `rows`** — render a textarea composer with the same @-mention autocomplete and keyboard navigation.

### Changed

- **CommandPalette** — full light-mode support; previously the panel, items, group headers, kbd hints, and footer were dark-only. Dark mode is unchanged.

### Fixed

- **DiffSquares** — theme CSS variable fix for both modes.
- **Chat** — `SENDER_COLORS` system text fallback token.

---

## [1.2.4] - 2026-06-14

### Added

- **Cursor skills** — `bear-ui-standards`, `bear-component-workflow`, `bear-js-fundamentals`, `bear-code-quality`, `bear-release-workflow` under `.cursor/skills/`
- **`generateBearId` / `useBearId`** — `Bear_{component}_{suffix}` DOM id format (e.g. `Bear_button_482931`)
- **`CssBaseline`** — global box-sizing and body reset from theme CSS variables
- **`ToggleButton` / `ToggleButtonGroup`** — MUI-style exclusive/multi selection
- **`FormControl`** — label, error, helper, disabled propagation via context
- **`Snackbar`** — anchored message with action and auto-hide
- **`TableSkeleton` / `FormSkeleton` / `CardSkeleton`** — loading placeholders
- **Input `multiline`** — `rows`, `minRows`, `maxRows`, `readOnly`, `inputRef`, `inputProps`
- **BearProvider** — `defaultProps`, `direction` (RTL), `density`, controlled `mode` + `onModeChange`
- **`useBearDirection`**, **`useBearDensity`**, **`useBearDefaultProps`** hooks
- **`docs/MUI_PARITY.md`** — Bear ↔ MUI prop mapping

### Changed

- **Button** — `disableRipple`, `href`, `component`, `disableElevation`; simplified ripple handlers
- **Modal** — `disableEscapeKeyDown`, `hideBackdrop`, `keepMounted`
- **Drawer** — `anchor` (alias `side`), `variant` (`temporary` | `persistent` | `permanent`)
- **FormField** — integrates `FormControl` context; uses `useBearId`
- **Checkbox / Radio** — `useBearId` for stable input ids
- **Select** — `displayEmpty`, `renderValue`, `native` prop types
- **Toast** — uses shared `generateBearId`
- **All components** — `id?` and `testId?` on prop types; 72 new `*.const.ts` root-class files
- **`useBearComponent`** — reads overrides from main `BearProvider` context

### Migration

- Prefer `useBearId('ComponentName')` + `resolveBearId(id, generated)` — never `id ?? useBearId()`
- Wrap form fields in `FormControl` for shared label/error/disabled state
- Set `BearProvider` `direction="rtl"` for RTL layouts

---

## [1.2.3] - 2026-04-13

### Changed

- **Build Pipeline**: Migrated from Tailwind CSS to AeroCraft (`@forgedevstack/aerocraft`).
  - Replaced `tailwind.config.js` with `aerocraft.config.ts` — same `bear-` prefix, all utility groups enabled, responsive variants active.
  - Created `postcss-bear-variants.cjs` — Bear-owned PostCSS plugin that generates `dark:`, `hover:`, `focus:`, `active:`, `disabled:`, `group-hover:`, and other state variant classes by scanning source files. Runs after AeroCraft in the PostCSS pipeline.
  - Updated `postcss.config.js` to chain `aerocraftPlugin` + `bearVariants`.
  - Replaced `build:css` script — now uses `postcss-cli` instead of `tailwindcss` CLI.
  - Removed `tailwindcss` and `autoprefixer` from devDependencies; added `@forgedevstack/aerocraft` and `postcss-cli`.
  - Updated `_base.css` — replaced `@tailwind base/components/utilities` with `@aerocraft all`. Expanded CSS variables to include full secondary, success, warning, danger, info, and neutral color scales.

- **Drawer**: Refactored for better code organization.
  - Extracted `sizeClasses`, `positionClasses`, `transformOpen`, `transformClosed` to `Drawer.const.ts` with strong typing.
  - Extracted `lockBodyScroll` utility to `Drawer.utils.ts`.
  - Added `BORDER_SIDE_MAP` constant for conditional border classes.

### Added

- **Media Player Banner**: Coming to ForgeStack — `@forgedevstack/player` (Torch). A dedicated player package with playlists, subtitles, picture-in-picture, streaming, and AirPlay, designed to work seamlessly with Bear UI.

---

## [1.2.2] - 2026-03-24

### Added

- **AnimatedCounter**: Smoothly animated number transitions with formatting, easing, prefix/suffix, thousand separators, and viewport-triggered animation.
- **GlowCard**: Card with animated glow effects that follow the mouse cursor. Four effect modes: ambient (radial gradient), border (border-edge glow), spotlight (focused beam + border), and pulse (continuous animation). Configurable color, intensity, border width, and radius.
- **MediaPlayer**: Audio and video player with custom controls, progress bar, seek, volume, mute, and fullscreen. Custom icon props for play, pause, mute, unmute, and fullscreen buttons. Bear icons by default.
- **Heatmap**: GitHub contribution-style calendar heatmap with configurable color scales, cell sizes, day/month labels, and interactive tooltips.
- **TagCloud / WordCloud**: Weighted tag visualization where font size and opacity scale proportionally with each tag's value. Configurable color palette.
- **CurrencyInput**: Locale-aware currency input built on Bear Input. Currency symbol as string key or custom ReactNode. Auto-formatting, min/max bounds, and multiple currency support (USD, EUR, GBP, JPY, etc.).
- **TimelineChart**: Horizontal Gantt-like timeline for visualizing schedules, project phases, and task durations with color-coded bars and axis labels.
- **ImageAnnotation**: Pin annotations on images with click-to-add, inline label editing, and delete functionality. Uses Bear Popover for hover labels and edit inputs. Custom popover content via `renderPopover` prop.
- **Heatmap**: Added `renderTooltip` prop for custom Bear Popover hover content per cell.
- **TagCloud**: Added `layout` prop ('flow' | 'circle') and `mobileCompact` for responsive horizontal scroll on small screens.

### Changed

- **Stepper**: Refactored for better mobile/desktop appearance. Labels now use Typography with configurable props (global and per-step). StepperControls extracted to its own file. All magic numbers replaced with named constants. Indicator content logic moved to utility functions. Fixed useMemo missing dependency. Improved horizontal layout to avoid forced scrolling on desktop.
- **DiffSquares**: Fixed light mode background (was dark-only). Added portal demo showing popover with DiffViewer on cube click.
- **DiffViewer**: Added `spacing` prop (compact/comfortable/spacious) for line density control. Added `showLineHoverInfo` prop for inline "Added"/"Removed" labels on hover. Stats bar now includes unchanged line count.

### Portal

- **Carousel**: Updated "Coming to ForgeStack" banner with live npm and railjs.com links for @forgedevstack/rail.
- **Stepper**: Comprehensive examples page with basic, descriptions, alternative label, vertical, windowed overflow (3 dots), breakpoint-aware, sizes, dashed connectors, and StepperControls demos. Full props tables for Stepper, Step, and StepperControls.
- All eight new component documentation pages include props tables, multiple examples, and LinesOfCode indicators.
- **Introduction**: Updated version badge to 1.2.2, added more popular component cards (GlowCard, Stepper, DiffViewer, Heatmap), fixed horizontal scroll, moved all strings to constants, added Rail to ecosystem.
- Reusable `PropsTable` component created for consistent props documentation across all pages.

---

## [1.2.1] - 2026-03-20

### Changed

- Portaled dropdowns and overlays with scroll-safe positioning.

---

## [1.1.9] - 2026-03-12

### Added

- **Input / TextField (start/end slots)**: `InputProps.startAdornment` and `InputProps.endAdornment` for start/end slots (e.g. prefix text, icon buttons). Pass any ReactNode; no standalone component. Existing `leftAddon`/`rightAddon` still supported; `InputProps` takes precedence when set.
- **Tabs**: `TabList` now supports `maxVisibleTabs` (e.g. `5`) — visible tabs plus a "..." overflow dropdown for the rest. Selected tab is always shown first. `wrap` prop enables flex-wrap so tabs break to the next line without breakpoints (auto-align).

### Changed

- **Tabs**: Overflow dropdown uses Bear `Dropdown` and `BearIcons.MoreHorizIcon`. When a tab is selected from the dropdown, it moves to the first visible position on the next render.

### API

- **Input**: `InputProps?: { startAdornment?: ReactNode; endAdornment?: ReactNode }`; export `InputPropsInput`.
- **TabList**: `maxVisibleTabs?: number`; `wrap?: boolean`.

---

## [1.1.5] - 2026-02-24

### Portal Enhancements

- **Sidebar Search**: Live component filter in the sidebar — type to instantly find any component, hook, or page. Auto-expands matching groups.
- **Copy Import Button**: One-click "Copy import" on every component documentation page — copies `import { ComponentName } from '@forgedevstack/bear'`.
- **Breadcrumbs**: Navigation breadcrumbs on component and documentation pages for better context and back-navigation.
- **Accessibility Docs**: New documentation page covering focus management, ARIA attributes, keyboard navigation, and color contrast guidelines.

### Documentation

- **CONTRIBUTING.md**: New contributor guide covering branch workflow, how to add components (types, const, tsx, index), coding rules, and portal development.
- **README Comparison Table**: Added feature comparison vs Material UI, Ant Design, and Chakra UI with bundle size, Tailwind integration, dark mode, and TypeScript coverage.

---

## [1.1.4] - 2026-02-24

### New Components

- **DateRangePicker**: Two-calendar range picker with preset ranges (Today, Last 7 days, Last 30 days, This month, Last month), clearable selection, min/max date constraints, and three sizes.
- **TreeSelect**: Hierarchical dropdown selector with expandable tree nodes, single or multi-select, search filtering, tags for selected values, and keyboard-accessible expand/collapse.
- **ImageGallery / Lightbox**: Responsive image grid with configurable columns and gap. Click-to-open full-screen lightbox with keyboard navigation (Arrow keys, Escape), image counter, and captions.
- **ContextMenu**: Right-click context menus with nested submenus, keyboard shortcut labels, icons, danger items, and dividers. Auto-closes on click outside or Escape.
- **NumberFormatter**: Locale-aware number display supporting decimal, currency, percent, compact, and unit styles via `Intl.NumberFormat`. Optional animated value transitions with eased interpolation.
- **InfiniteScroll**: Scroll-to-load wrapper using `IntersectionObserver` sentinel. Supports auto and manual modes, inverse scroll (chat-like), customizable loader/end-message, and configurable threshold.
- **ColorSwatch / ColorSwatchGroup**: Individual color swatch circles with check marks and optional labels. Group component for palette selection — supports single and multi-select, configurable grid columns, four sizes.
- **SplitButton**: Primary action button with a dropdown arrow for secondary actions. Four variants (primary, secondary, outline, danger), loading state, and left/right dropdown alignment.
- **Popconfirm**: Inline confirmation popover with title, description, confirm/cancel buttons, four placement options, and a danger variant for destructive actions (~120 LOC).
- **Result**: Full-page feedback component for success, error, info, warning, 404, 403, 500 statuses with SVG icons, title/subtitle Typography, and extra action slots (~130 LOC).
- **Descriptions**: Key-value detail display with horizontal/vertical layouts, bordered/unbordered modes, configurable columns, and three sizes (~160 LOC).
- **Anchor**: Scroll-spy sidebar navigation using IntersectionObserver, smooth scrolling, nested links with indent, and active indicator bar (~140 LOC).
- **Affix**: Sticky positioning wrapper that fixes children to the viewport on scroll, supports top/bottom position and configurable offset (~65 LOC).
- **RingProgress**: SVG circular progress indicator with multiple colored sections, round caps, configurable size/thickness, and center label slot (~100 LOC).
- **Spoiler**: Show/hide content with smooth CSS transition, "Show more / Show less" toggle, configurable max height, and custom labels (~85 LOC).
- **LoadingOverlay**: Semi-transparent overlay with spinner, configurable opacity/blur/zIndex, optional label, and smooth fade transition (~90 LOC).
- **Blockquote**: Styled quotation block with colored left border, optional icon, five color variants (default, primary, success, warning, error), and citation (~70 LOC).
- **Indicator**: Positioned dot/badge on any element with 9 positions, optional label, processing pulse animation, custom color/size, and border ring (~110 LOC).
- **CheckboxCard / CheckboxCardGroup**: Checkbox rendered as selectable cards with icon, description, three sizes, three variants, and group management for multi-selection (~180 LOC).
- **RadioCard / RadioCardGroup**: Radio rendered as selectable cards with radio indicator, React context for group management, three variants, and three sizes (~175 LOC).
- **ActionIcon**: Icon-only square button with five variants, five colors, five sizes, loading spinner, disabled state, and configurable radius (~95 LOC).
- **Fieldset**: Semantic `<fieldset>` with `<legend>`, description via Typography, three variants (default, filled, unstyled), disabled state, and radius options (~65 LOC).

### Fixed

- **SignPad**: Canvas now fills 100% of its container width using `ResizeObserver`. Drawing works correctly at any size. Replaced `useState` for `lastPoint` with `useRef` to prevent stale closures during drawing. Removed fixed `width`/`height` CSS dimensions — canvas CSS width is always 100%, height is configurable via the `height` prop.
- **TimePicker (Dial Variant)**: Selecting an hour now auto-switches to minute mode (like Material UI). Replaced confusing arrow mode-switch buttons with clickable "HH" / "MM" labels in the time display — click the hour or minute portion to switch modes. Active mode is visually highlighted. Added invisible hit-area circles on clock face for consistent click targets.
- **ColorPicker**: Theme-aware popup — supports both light and dark mode with proper background, border, and text colors. Extracted all constants (presets, sizes, classes) to `ColorPicker.const.ts`. Replaced inline `sizeClasses` object with shared constant. Improved popup appearance with rounded corners and smooth entry animation.

### Added

- **Input `autoFormat` prop**: Auto-format text on change using Anvil string utils. Supports `'capitalize'`, `'uppercase'`, `'lowercase'`, `'titleCase'`, `'sentenceCase'`, or `'none'`. Format functions imported from `@forgedevstack/anvil`.
- **Input `validation` prop**: Inline validation using Bear's `ValidationRule` type (reuses Form validation). Supports `validateOnBlur` (default `true` when validation is set) and `validateOnChange` for real-time validation. Displays validation errors below the input.
- **Anvil `uppercase()` and `lowercase()`**: Added two new string utility functions to `@forgedevstack/anvil` — `uppercase(str)` and `lowercase(str)`.
- **PostCSS Plugin** (`@forgedevstack/bear/postcss`): Enables `@BearIncludeAll;` directive to inject all Bear styles, and `@BearInclude 'base';` / `'buttons'` / `'alerts'` / `'effects'` / `'marquee'` for modular style imports. Works in CSS and SCSS.
- **Modular CSS exports**: Individual CSS modules available at `@forgedevstack/bear/styles/base.css`, `./styles/buttons.css`, `./styles/alerts.css`, `./styles/effects.css`, `./styles/marquee.css`.

### Changed

- **Build**: Enabled esbuild minification for smaller output. Added `@forgedevstack/anvil` to Rollup externals (prevents bundling Anvil into Bear). Added `build:modules` script to copy PostCSS plugin and modular CSS files to dist.
- **CSS Architecture**: Split `main.css` into five modular files (`_base.css`, `_buttons.css`, `_alerts.css`, `_effects.css`, `_marquee.css`). `main.css` now imports all modules. Existing `styles.css` import remains fully backward-compatible.

---

## [1.1.0] - 2026-02-07

### Added

- **ResizablePanel**: Two-pane resizable layout with draggable divider. Horizontal/vertical, min/max size, dark mode support.
- **FileTree**: File/folder tree component built on TreeView. Selection, expand/collapse, icons.
- **ResizableTextarea**: Textarea with optional resizable height via drag handle. Min/max height, light/dark theme.
- **Typography**
  - **`gradient` prop**: Wrap content in gradient text (e.g. `gradient={['#22c55e', '#16a34a']}`).
  - **`typewriter` prop**: Typewriter effect with configurable texts, loop, speed, cursor (grid-table portal style).
- **Button**
  - **Icon size**: Icons in buttons now scale to match the label text (1em). SVG icons inside `leftIcon`/`rightIcon` are sized via `[&_svg]:bear-w-[1em] [&_svg]:bear-h-[1em]`.
  - **`textVariant` prop**: Button label can use Typography variants (e.g. `h1`, `body1`). Use with `BearProvider` `customTypography` to apply your own text styles.
- **Custom variants via provider**: You can register custom Button (and typography) variants via `BearProvider`:
  - `customVariants` – add custom color variants and use them as `<Button variant="myBrand">`.
  - `customTypography` – add custom text styles and use them as `<Typography variant="myStyle">` or `<Button textVariant="myStyle">`.
  - See README and BearProvider JSDoc for examples.

### Changed

- Button label now renders with Typography using the new `textVariant` prop (default `inherit`), so you can align button text with your design system.
- Typography and ResizablePanel use constants in `.const.ts` and props destructuring (`const {} = props`). Import order convention: `@utils` last (see .cursor rules).

## [1.0.9] - 2026-02-15

### Added

#### New Components (Batch 2)
- **Masonry**: Pinterest-style masonry grid layout
  - Responsive column breakpoints (base, sm, md, lg, xl)
  - Configurable gap, auto-balancing across columns
  - Lightweight, zero-dependency

- **Watermark**: Overlay watermark text/image on content
  - Multi-line text support
  - Rotation, opacity, font customization
  - Tamper prevention via MutationObserver
  - Image watermark support

- **Marquee**: Infinite scrolling content
  - Horizontal and vertical directions
  - Pause on hover/click
  - Gradient edge fade
  - Configurable speed and gap

- **CountdownTimer**: Visual countdown with days/hours/min/sec
  - 4 variants: default, card, flip, minimal
  - 4 sizes: sm, md, lg, xl
  - Duration or target date mode
  - onComplete/onTick callbacks
  - Custom render function

- **Spotlight**: macOS-style search overlay (Cmd+K)
  - Grouped actions with icons and descriptions
  - Search highlighting
  - Arrow key navigation
  - Custom filter function
  - Theme-aware via CSS variables

- **Typewriter**: Animated typing text effect
  - Multi-text looping
  - Customizable type/delete speed
  - Cursor with blink animation
  - onComplete/onWordComplete callbacks
  - Polymorphic HTML tag

- **Dock**: macOS-style dock bar with magnification
  - Hover magnification with configurable distance
  - 4 positions: top, bottom, left, right
  - Badges, active states, tooltips
  - Glassmorphism backdrop

- **GradientText**: Text with gradient colors
  - 10 built-in presets (primary, sunset, ocean, forest, fire, purple, neon, candy, aurora, midnight)
  - Custom color arrays
  - 8 gradient directions
  - Animated gradient shift
  - Theme-aware primary preset

#### New Components (Batch 1)
- **Map**: Interactive map component with markers, zoom, and tile providers
  - OpenStreetMap, CartoDB Light/Dark, Stamen Terrain providers
  - Custom markers with labels, popups, icons, and colors
  - Drag, scroll zoom, double-click zoom
  - Controlled and uncontrolled viewport
  - Full theme support (light/dark)

- **CodeEditor**: Syntax-highlighted code editor with line numbers
  - 14 languages (TypeScript, JavaScript, Python, HTML, CSS, JSON, SQL, Shell...)
  - Dark and light themes (Catppuccin-inspired)
  - Auto-indent, auto-close brackets, tab handling
  - Read-only mode, word wrap, custom fonts
  - Zero dependencies

- **Cropper**: Image cropping component
  - Aspect ratio presets (free, 1:1, 4:3, 16:9, etc.)
  - Rectangle and circle crop shapes
  - Zoom and rotation sliders
  - Rule-of-thirds grid overlay
  - Drag handles for precise cropping
  - Outputs cropped image as data URL

- **Transition**: Declarative enter/leave transition wrapper
  - 11 built-in presets (fade, slide-up/down/left/right, scale, rotate, flip, collapse)
  - Custom enter/leave styles
  - Unmount on hide option
  - Enter/leave lifecycle callbacks

- **Motion**: Framer Motion-inspired animation component
  - initial, animate, exit states
  - whileHover, whileTap interactions
  - Custom transition duration, delay, easing
  - In-view trigger support

#### Enhanced Components
- **Carousel**: Major enhancements
  - New transitions: `fade`, `zoom`, `flip` (in addition to `slide`)
  - New indicator styles: `thumbnails`, `numbers`, `bars`, `dots`
  - Progress bar for auto-play
  - Slide counter display
  - Keyboard navigation (arrow keys)
  - Mouse drag to navigate
  - Custom active color
  - Transition duration control

#### New Hooks
- **useAnimate**: Programmatic Web Animations API hook
  - 25+ built-in presets (fadeIn, bounceIn, shake, rubberBand, tada, wobble, jello...)
  - Play, pause, cancel, reverse controls
  - Custom keyframe support
  - isPlaying / isFinished state

- **useResponsive**: Resolves responsive prop values based on viewport
  - `useResponsive({ base: 1, md: 2, lg: 4 })` returns correct value
  - `useResponsiveProps` for resolving multiple props at once

#### New Utilities
- **createSlots**: Composable slot-based component pattern
  - Named sub-components (like Radix UI)
  - Required/multiple slot configuration
  - Context-based slot distribution

### Changed
- Carousel now supports `transition`, `indicator`, `thumbnails`, `keyboard`, `draggable`, `showProgress`, `showCounter`, `activeColor` props
- Updated portal documentation with new component pages

---

## [1.0.8] - 2026-02-09

### Added

#### New Components
- **JsonViewer**: Pretty-print and explore JSON data
  - Expandable/collapsible nodes with depth control
  - Data type indicators and syntax highlighting
  - Copy button and value click callbacks
  - Theme-aware light/dark mode support

- **DiffViewer**: Compare and visualize text/code differences
  - Split and unified view modes
  - Line numbers and diff statistics
  - Addition/deletion highlighting
  - Theme-aware colors

- **Chat**: Full-featured chat interface
  - Message bubbles with avatars and timestamps
  - Typing indicator animation
  - Message status (sending, sent, delivered, read)
  - User/bot/system message types
  - Loading states and disabled input

- **FloatingChat**: Chat widget bubble
  - Floating action button with badge count
  - Animated open/close transitions
  - Customizable position (bottom-left/right)
  - Welcome message and powered-by footer
  - Controlled and uncontrolled modes

- **Terminal**: Console/terminal emulator
  - Multi-theme support (dark, light, matrix)
  - Command history with up/down navigation
  - Customizable prompt (user@host:path$)
  - Line types: input, output, error, success, warning, info, system
  - Loading indicator and read-only mode

#### New Hooks
- **useOnline**: Detect online/offline network status
- **useIdle**: Detect user inactivity with configurable timeout
- **useLongPress**: Long press gesture detection
- **useWebSocket**: WebSocket connection with auto-reconnect
- **usePageVisibility**: Detect tab visibility changes

### Documentation

- Added documentation pages for all new v1.0.9 components (JsonViewer, DiffViewer, Chat, FloatingChat, Terminal)
- Added documentation pages for all new v1.0.9 hooks (useOnline, useIdle, useLongPress, useWebSocket, usePageVisibility)
- Updated sidebar navigation with new "Developer" and "Chat" component groups

## [1.0.8] - 2026-02-09

### Added

- **Portal Documentation Improvements**: Better light/dark mode table styling for all component pages
  - Props tables now have proper light mode text colors
  - Added theme-aware background colors for table headers and body
  - Prop names highlighted in pink for better visibility

- **BackTop Component**: Scroll to top button with customizable visibility threshold
  - Built on Bear's `Button` component for consistent styling and theming
  - All Button variants supported (primary, secondary, ghost, etc.)
  - Includes spotlight hover effect from Button
  - Configurable size, position, and animation
  - Custom content support

- **Confetti Component**: Celebration confetti effect 🎉
  - `useConfetti` hook for programmatic control
  - Customizable colors, count, origin, spread, and velocity
  - Auto-hide with duration and onComplete callback

- **Tour Component**: Feature tour/onboarding walkthrough
  - Step-by-step guided tours with spotlight effect
  - Flexible placement options (12 positions)
  - `useTour` hook for programmatic control
  - Customizable buttons, indicators, and callbacks

- **QRCode Component**: QR code generator
  - Multiple error correction levels (L, M, Q, H)
  - Custom colors and transparent backgrounds
  - Center logo/image support
  - SVG-based for crisp rendering at any size

- **Custom Typography Variants**: Create your own typography like "b250", "display1"!
  - Define in BearProvider: `customTypography={{ b250: { fontSize: '25px', fontWeight: 'bold' } }}`
  - Use anywhere: `<Typography variant="b250">Custom text</Typography>`
  - Runtime support: `addTypography('promo', { fontSize: '28px' })`
  - Query functions: `hasTypography('b250')`, `getTypography('b250')`

- **Simple Color Theming**: Pass a color string instead of a full color scale!
  - `theme={{ colors: { primary: '#3b82f6' } }}` - auto-generates full 50-950 scale
  - `theme={{ colors: { primary: 'blue' } }}` - named colors work too!
  - Supported named colors: red, blue, green, yellow, orange, purple, pink, cyan, teal, indigo, violet, rose, amber, lime, emerald, sky, slate, gray, zinc, neutral, stone

- **Custom Variants System**: Create your own button variants!
  - Define custom variants in BearProvider: `customVariants={{ redBrand: { bg: '#dc2626', bgHover: '#b91c1c', text: '#fff' } }}`
  - Use anywhere: `<Button variant="redBrand">Click me</Button>`
  - Add variants at runtime: `addVariant('myBrand', { bg: '#...', text: '#fff' })`
  - Check if variant exists: `hasVariant('myBrand')`
  - Get variant config: `getVariant('myBrand')`

- **useBearVariants Hook**: Work with custom variants programmatically
  - `const { customVariants, hasVariant, getVariant, addVariant } = useBearVariants()`

- **BearContext Export**: Context now exported for advanced use cases

### Changed

- **Button**: Now supports custom variants alongside built-in variants
  - Variant prop accepts any string (with TypeScript autocomplete for built-in)
  - Custom variants get automatic hover states via CSS brightness filter
  - Custom variant CSS variables: `--bear-{variantName}-bg`, `--bear-{variantName}-text`, etc.

- **Type Naming**: Renamed `EmberSize` → `BearSize`, `EmberVariant` → `BearVariant`
  - Old names still exported as deprecated aliases for backward compatibility

- **Default Primary Color**: Changed from amber (#f97316) to Bear's signature pink (#ec4899)

### Fixed

- TypeScript build errors in Grid, Flex, useBearComponent, and BearProvider
- Deep merge type safety improvements
- **Alert Component**: Now uses CSS variables for theme-aware colors (`--bear-success-*`, `--bear-danger-*`, etc.)
- **BottomSheet Component**: Now properly supports light/dark themes
- **Drawer Component**: Now properly supports light/dark themes
- **BackTop Component**: Theme-aware colors using CSS variables

### Documentation

- **Enhanced Theming Page**: Complete guide with simple color strings, custom variants, and useBear hook
- **Updated Component Pages**: All pages now use real Bear components instead of mock HTML
  - Accordion, AppBar, Avatar, Card, Checkbox, Modal, Switch updated with correct component APIs
  - Live examples now actually render Bear components

- **useBearComponent / useBC Hook**: New hook for global component customization
  - Register style overrides for any component: `useBearComponent('Button', { root: { borderRadius: '9999px' } })`
  - Shorthand alias: `useBC('Button')`
  - Includes `BearComponentProvider` for app-wide component styling
  - Full TypeScript support with component-specific types

- **useSpotlight Hook**: Mouse-follow spotlight effect for interactive elements
  - Radial gradient that follows cursor position
  - Configurable size, color, and enabled state
  - Smooth opacity transitions

- **Button Spotlight Effect**: New `spotlight` prop for mouse-follow hover effect
  - Enable with `<Button spotlight>`
  - Customize with `spotlightColor` and `spotlightSize` props
  - Creates premium, interactive button experiences

- **Button Variant Configuration**: New `variants` prop on BearProvider
  - Configure colors per variant: `variants={{ Button: { primary: { bg: '#ec4899', bgHover: '#db2777' } } }}`
  - Supports bg, bgHover, bgActive, bgDisabled, text, textDisabled, border, borderHover, ring

### Changed

- **BearProvider**: Enhanced theming with global component overrides
  - New `components` prop for global component style overrides
  - New `variants` prop for variant color configurations
  - Deep merge for theme overrides (properly merges nested color scales)
  - All color scales now set as CSS variables (primary, secondary, success, warning, danger, info, neutral with all shades 50-950)
  - Typography, shadows, spacing, and border radius as CSS variables
  - Added `registerComponent()` and `registerVariant()` methods to context

- **Button**: Now uses CSS variables for full color customization
  - Colors driven by `--bear-primary-500`, `--bear-btn-primary-bg`, etc.
  - Text content now uses Typography component for consistency
  - Component overrides applied from BearProvider context

- **Portal Banner**: Updated to promote ForgeStack CLI launch

### New CSS Variables

```css
/* Color scales (50-950 for each) */
--bear-primary-{50-950}
--bear-secondary-{50-950}
--bear-success-{50-950}
--bear-warning-{50-950}
--bear-danger-{50-950}
--bear-info-{50-950}
--bear-neutral-{50-950}

/* Button variant colors (optional overrides) */
--bear-btn-{variant}-bg
--bear-btn-{variant}-bg-hover
--bear-btn-{variant}-bg-active
--bear-btn-{variant}-text
--bear-btn-{variant}-border
--bear-btn-{variant}-ring
```

---

## [1.0.7] - 2026-02-01

### Added

- **RichEditor**: Mobile toolbar with responsive positioning
- **SignPad**: Fixed touch scroll on mobile devices
- **Kanban**: New drag-and-drop kanban board component
- **EmojiPicker**: New emoji selection component
- **VirtualList**: Virtualized list for large datasets
- **useDragDrop**: New hook for custom drag-and-drop interactions
- **Button**: Icon shorthand prop (`icon` + `iconPosition`)

### Fixed

- **ColorPicker**: Touch interaction improvements
- **SignPad**: Prevented page scroll while signing on mobile

---

## [1.0.6] - 2026-01-29

### Changed

- **DateTimePicker**: Removed. Use DatePicker + TimePicker instead.
- **DatePicker**: Calendar now renders in portal with high z-index (9999) above all elements; click-outside includes calendar area.
- **TimePicker**: New dropdown variants – `dropdownVariant: 'columns' | 'dial' | 'auto'`; `dropdownVariantBreakpoint` for responsive layout (dial on wide screens, columns on narrow). Columns = scrollable hours/minutes/AM-PM; dial = clock face. CANCEL/OK buttons.
- **Drawer**: Open/close slide animation (300ms); backdrop fades in/out.
- **SignPad**: Responsive – max-w-full, overflow-hidden on canvas wrapper.
- **Calendar**: Added `CALENDAR_DROPDOWN_Z_INDEX` constant (9999) for dropdown layering.

### Portal

- **Topbar**: Removed Admin link; added Templates (Coming soon, disabled).
- **Roadmap**: New page with phases, status, and diagram.
- **Templates**: New page (Coming soon, disabled).
- **Navigation**: Removed DateTimePicker from nav; added Roadmap and Templates.

---

## [1.0.5] - 2026-01-29

### Changed

- **BearProvider**: Single source of truth for theme
  - Adds/removes Tailwind `dark` class on `document.documentElement` when `mode` changes
  - All `dark:` variants (inputs, forms, sidebar, etc.) now respond to `useBear().toggleMode()` and `setMode()`
  - No separate theme hooks or sync components needed; wrap app with `BearProvider` and use `useBear()` or `useBearMode()`

- **Button**: Dark/light support and border overrides
  - Outline variant: full dark mode support (`dark:bear-text-bear-400`, `dark:bear-border-bear-400`, disabled states)
  - All variants tested for light and dark; ghost and outline are theme-aware
  - Borders can be overridden from outside via `className` (e.g. `className="border-2 border-blue-500 dark:border-blue-400"`)

### Portal

- Wrapped app with `BearProvider`; Topbar uses `useBear().mode` and `toggleMode` for theme toggle
- Theme toggle now drives all components via BearProvider’s `dark` class

### CMS Admin

- Removed custom ThemeInit/useTheme; theme driven solely by BearProvider
- Admin layout theme toggle uses `useBearMode()`; redirect `/` → `/admin/` in dev so app loads at correct URL

---

## [1.0.4] - 2026-01-28

### Changed

- **RichEditor**: Fixed light mode support
  - Code blocks (`pre`) now have proper light mode styling (gray background, dark text)
  - Added border for better visibility in light mode
  - Dark mode styles properly applied via `.dark` class

- **TimePicker**: Complete light/dark mode refactor
  - All CSS classes moved to constants with BEM naming (`Bear-TimePicker__*`)
  - Dropdown, options, buttons all support light mode
  - Proper text colors for both themes

- **CodeBlock**: Major refactor with light/dark mode
  - Added `theme: 'auto' | 'light' | 'dark'` prop (default: 'auto')
  - Auto theme follows system preference
  - Uses Typography component for title
  - BEM class naming (`Bear-CodeBlock`, `Bear-CodeBlock__header`, etc.)
  - Added `bear-` prefix to all utility classes
  - Added `testId` and `id` props for accessibility

- **SignPad**: Fixed light/dark mode support

- **Editable**: Complete dark mode fix
  - All classes now use `bear-` prefix
  - Preview, Input, Control all support light/dark mode
  - BEM naming (`Bear-Editable__preview`, `Bear-Editable__input`, etc.)

- **Icon Library**: Added new feature icons
  - `PaletteIcon` - Design/color picker concept
  - `WrenchIcon` - Customization/tools
  - `AccessibilityIcon` - A11y features
  - `TypeScriptIcon` - TypeScript logo
  - `SparklesIcon` - New features/magic
  - `RocketIcon` - Launch/fast performance

- **Sidebar**: Collapsible navigation sections
  - Each section can be expanded/collapsed
  - State persisted in localStorage
  - Pink item count badges
  - ChevronRight icon with rotation animation

- **Topbar**: Complete redesign
  - Glassmorphism effect with backdrop blur
  - Integrated search bar with keyboard shortcut display (⌘K)
  - Tooltips on all action buttons
  - Better icon styling and hover states
  - Gradient banner with improved styling

- **RichEditor**: Complete light/dark mode fix + More options button
  - Changed from `bear-` prefixed classes to standard Tailwind classes
  - White background with subtle border in light mode
  - Gray-50 toolbar background in light mode
  - Proper text contrast in both themes
  - Fixed dropdown and color picker styling
  - Added `ToolbarMore` component with "+" button for overflow options
  - New `RICH_EDITOR_COMPACT_TOOLBAR` preset with more button
  - Support for `'more'` toolbar option

- **Editable**: Fixed light mode visibility
  - Added border on hover for better visibility
  - Improved text contrast

- **Icon Library**: Added `GridIcon`

### New Hooks

- **useClipboard**: Copy text to clipboard with status tracking
- **useDebounce** / **useDebouncedCallback**: Debounce values and callbacks
- **useThrottle** / **useThrottledCallback**: Throttle values and callbacks
- **useLocalStorage**: Persist state in localStorage with tab sync
- **useKeyPress**: Detect keyboard shortcuts with modifier support
- **useIntersectionObserver** / **useInView**: Viewport detection

### New Components

- **Skeleton**: Loading placeholder with pulse/wave animations
  - Variants: text, circular, rectangular, rounded
  - Sub-components: SkeletonText, SkeletonAvatar, SkeletonCard

- **Rating**: Star rating component
  - Half-star support
  - Custom icons
  - Hover preview
  - Value labels

- **Stepper**: Multi-step wizard
  - Horizontal/vertical orientation
  - Step status: pending, active, completed, error
  - StepperControls for navigation

- **Timeline**: Event timeline
  - Left/right/alternate positioning
  - Custom icons and colors
  - Pending/loading state

- **SpeedDial**: Floating action button with expandable actions
  - Directional expansion: up, down, left, right
  - Fixed positioning options
  - Hover or click activation

### Portal Updates

- Redesigned topbar with cleaner icons and text-based navigation
- Added documentation pages for all new hooks
- Hooks section added to Introduction page
- Updated Hooks index page with categorized hook listing

- **Switch**: Added icon support
  - New `uncheckedIcon` and `checkedIcon` props (ReactNode)
  - New `showIconsInThumb` prop to show icons inside thumb
  - Light/dark mode support for labels
  - BEM class naming (`Bear-Switch__*`)

### Portal

- **Icons Page**: Complete rewrite
  - Uses actual Bear icons from `@forgedevstack/bear`
  - Dynamic loading of icon categories from BearIcons namespace
  - Click to copy import statement
  - Uses Bear `Input` and `Typography` components

- **Introduction Page**: Major redesign
  - Replaced emoji icons with Bear SVG icons (mobile-friendly)
  - Added comparison table using `@forgedevstack/grid-table`
  - Added "MCP Integration - Soon" tag
  - Responsive feature cards (2 columns on mobile)

- **DataTable Page**: Added grid-table reference
  - Info card linking to `@forgedevstack/grid-table`
  - Links to npm and GitHub
  - Light mode: White background with dark stroke
  - Dark mode: Dark background with light stroke
  - Auto-detects theme changes via MutationObserver

- **CodeBlock (Portal)**: Improved copy button UX
  - Copy button switches to check icon when copied
  - Title/language shown in header with theme support
  - Proper dark mode styling

- **LinesOfCode (Portal)**: Added to all component documentation pages
  - Displays colored cube indicator based on component size
  - Green (<100 lines), Yellow (<200), Orange (<500), Red (>500)
  - Added to: ActiveBar, Box, Calendar, Chart, CodeBlock, Columns, Editable, Em, Gauge, Highlight, HoverCard, Mark, RichEditor, Sidebar, SignPad, Sparkline

### Previously Changed
- **Component Structure**: Restructured components with proper folder organization
  - Sidebar: Split into `Sidebar.tsx`, `Sidebar.const.ts`, `Sidebar.types.ts`, and `components/` subfolder with `SidebarItem` and `SidebarGroup`
  - Accordion: Added `Accordion.const.ts` with style constants
  - Modal: Added `Modal.const.ts` with size and style constants
  - Card: Added `Card.const.ts` with padding, radius, and variant constants
  - RichEditor: Complete restructure with proper folder organization
    - Added `components/` subfolder with `ToolbarButton`, `ToolbarDropdown`
    - Added `helpers/` folder with `formatHelpers.ts` for all format operations
    - Using Bear's icon library (`Icon/icons/editor.tsx`) - added `TextIcon` for heading dropdown
    - Using Bear's `ColorPicker` component for text and highlight colors
    - Added `RichEditor.kiln.tsx` for Kiln documentation
    - Added heading dropdown (H1-H6 + paragraph) with styled previews
    - Added text color and highlight color pickers using Bear's ColorPicker
    - Added text alignment options (left, center, right, justify)
    - Added indent/outdent controls
    - Added clear formatting button
    - Added image upload button and paste support (`allowImagePaste` prop)
    - Fixed H1-H6, lists (bullet/ordered), blockquote, code, and link functionality
    - Added proper content styles with dark mode support
    - BEM class naming throughout (`Bear-RichEditor`, `Bear-RichEditor__toolbar`, etc.)
    - Added `ToolbarColorPicker` component with small circle button, popup palette (above content with z-index), recent colors, and apply last button
    - Fixed light mode styling matching FileUpload component (dashed border, proper colors)
    - Added to Popular Components on Introduction page
- **RichEditor Documentation**: Enhanced with comprehensive examples
  - Text formatting only toolbar example
  - Headings & lists configuration
  - Code & quotes configuration
  - HTML output preview
  - Form integration example
  - Read-only and disabled states
  - No toolbar (keyboard shortcuts only) example
  - Keyboard shortcuts section
  - Example toolbar configurations
- **Dark Mode**: Fixed dark mode support across all components
  - Updated Sidebar variant styles with proper `dark:` prefixes for `zinc-900` backgrounds
  - Fixed Sidebar item hover states for dark mode
  - Updated Modal with proper dark mode colors
  - Updated Card with dark mode border colors
- **All Components**: Added BEM-like class naming convention with `Bear-` prefix for consistent styling hooks
  - `Bear-Alert`, `Bear-Alert__icon`, `Bear-Alert__title`, `Bear-Alert__message`, `Bear-Alert__close`
  - `Bear-Button`, `Bear-Button__content`, `Bear-Button__icon`, `Bear-Button__text`, `Bear-Button__spinner`
  - `Bear-Card`, `Bear-Card__header`, `Bear-Card__title`, `Bear-Card__subtitle`, `Bear-Card__body`, `Bear-Card__footer`
  - `Bear-Input`, `Bear-Input__label`, `Bear-Input__field`, `Bear-Input__addon`, `Bear-Input__helper`
  - `Bear-Badge`, `Bear-Badge__dot`, `Bear-Badge__content`
  - `Bear-Modal`, `Bear-Modal__backdrop`, `Bear-Modal__container`, `Bear-Modal__header`, `Bear-Modal__title`, `Bear-Modal__body`, `Bear-Modal__footer`
  - `Bear-Typography`, `Bear-Typography--h1`, `Bear-Typography--body1`, etc.
  - `Bear-Avatar`, `Bear-Avatar__image`, `Bear-Avatar__initials`, `Bear-Avatar__status`
  - `Bear-AvatarGroup`, `Bear-AvatarGroup__item`, `Bear-AvatarGroup__overflow`
  - `Bear-Tabs`, `Bear-Tabs__list`, `Bear-Tabs__tab`, `Bear-Tabs__panel`
  - `Bear-Spinner`, `Bear-Spinner__track`, `Bear-Spinner__arc`
  - `Bear-Sidebar`, `Bear-Sidebar__header`, `Bear-Sidebar__nav`, `Bear-Sidebar__item`, `Bear-Sidebar__footer`
  - `Bear-Tooltip`, `Bear-Tooltip__trigger`, `Bear-Tooltip__content`
- **KilnLink**: Updated to use dynamic base URL based on current environment (protocol://hostname:6006)
- **KilnLink**: Added sandbox option with `showSandbox` prop for CodeSandbox integration

### Fixed
- **Kiln**: Added story format normalization to handle both object and array story formats
- **Kiln**: Updated CLI to support custom vite aliases from `kiln.config.json`
- **Kiln**: Fixed select warning by adding proper null coalescing for undefined values
- **BearCodeBlock**: Added BEM-like class naming (Bear-CodeBlock, Bear-CodeBlock-title, etc.) for consistent styling hooks
- **Package.json**: Fixed exports order - types now come before import/require to eliminate warnings
- **Hook Docs**: Updated all hook documentation pages (useBounce, useFloat, useParallax, usePulse, useShake, useSlide) to use `BearCodeBlock` component for proper dark mode support
- **BearCodeBlock**: Updated to use Bear components (Button, Typography) for proper theming
- **BearCodeBlock**: Added configurable labels prop for i18n support (copy/copied text)
- **BearCodeBlock**: Fixed dark/light mode text colors
- **Toast.kiln.tsx**: Fixed to use correct ToastProvider + useToast API
- **Icon**: Added missing exports (HomeIcon, InfoIcon, UsersIcon, UserIcon, UserPlusIcon, etc.)

### Added

#### Charts & Graphs (New Category)
- **Chart** - Flexible charting component supporting bar, line, area, pie, and donut charts
- **BarChart** - Standalone bar chart component with vertical/horizontal orientation
- **LineChart** - Line chart with smooth curves, fill area, and dot indicators
- **PieChart** - Pie and donut chart with customizable inner radius
- **Sparkline** - Compact inline chart for displaying data trends
- **Gauge** - Circular gauge component for displaying progress or metrics

#### Effects & Animation (New Category)
- **useSlide** - Hook for slide-in animations with customizable direction and distance
- **useParallax** - Hook for creating parallax scrolling effects
- **useBounce** - Hook for bouncy animations with customizable height
- **useFloat** - Hook for smooth floating animations in different directions
- **usePulse** - Hook for pulsing scale animations
- **useShake** - Hook for shake animations, perfect for error feedback

#### CSS Animations
- Added keyframes for bounce, float (vertical/horizontal/diagonal), pulse-scale, shake
- Added grow-up/grow-right animations for chart bars
- Added draw-line animation for SVG line charts
- Added fade-in and scale-in animations

### Changed
- Updated portal navigation to include new Charts & Graphs category
- Updated portal navigation to include new Effects & Animation category
- Added documentation pages for all new components and hooks
- Refactored Sparkline: moved utility functions to `Sparkline.utils.ts` and constants to `Sparkline.const.ts`
- Refactored Calendar: moved helper functions to `Calendar.helpers.tsx`
- Added Chart utilities: `Chart.const.ts` and `Chart.utils.ts`
- Sidebar now closes on mobile when selecting an item
- Updated props destructuring pattern to use `props` object

### Fixed
- Fixed forgestack portal sidebar to include MCP (coming soon)

### Code Quality
- All components now use `@utils`, `@hooks`, `@context` path aliases instead of relative paths
- Types still use relative imports due to `@types` being a reserved namespace in TypeScript
- Updated Breadcrumbs and Alert components with:
  - New props pattern: `(props) => { const {...} = props; }`
  - Constants moved to `name.const.ts` files
  - Added accessibility props: `testId`, `id`, `aria-*`
  - Added proper semantic HTML (`<ol>`, `<li>`) and ARIA attributes

### Portal Updates
- Renamed portal components with `Bear-` prefix (e.g., `BearCodeBlock`)
- Fixed dark mode support in code blocks
- Updated UseShake documentation to use BearCodeBlock component
- Refactored props pattern: components now use `(props) => { const { ... } = props; }` destructuring
- Created `Avatar.const.ts` with `AVATAR_SIZE`, `AVATAR_VARIANT`, `AVATAR_STATUS` constants
- Renamed Button constants to `BUTTON_SIZE`, `BUTTON_VARIANT` following naming convention

## [1.0.3] - 2026-01-26

### Added
- **RichEditor** - WYSIWYG editor with TipTap integration
- **Editable** - Inline editable component with preview/edit modes
- **HoverCard** - Card that appears on hover
- **ActiveBar** - Navigation bar with active state indicators
- **SignPad** - Digital signature capture component with touch/mouse support, customizable stroke, save/clear buttons
  - Portal documentation page added
  - Constants moved to `SignPad.const.ts`
  - Added to Popular Components on Introduction page
  - Auto-detects dark/light mode for stroke color
- **LinesOfCode** - Portal component showing lines of code with VSCode-style colored cubes
- **Box** - Flexible container component
- **Em** - Emphasis text component
- **Highlight** - Text highlighting component
- **Mark** - Text marking component
- **CodeBlock** - Syntax highlighted code block
- **StatCard** - Statistics card component
- **ActivityItem** - Activity feed item component
- **EmberLogo** - Logo component for Ember CMS

### Fixed
- Dark mode support for Calendar, Columns, DateTimePicker, Sidebar, Slider, Fab, Switch, Toast
- Fixed ref forwarding in Input component

## [1.0.2] - 2026-01-25

### Added
- Initial release of Bear UI component library
- 70+ components across Layout, Inputs, Data Display, Feedback, and Navigation categories
- Full TypeScript support
- Dark mode support
- Tailwind CSS integration
- Kiln storybook integration


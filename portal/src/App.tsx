import { useState, useEffect, Suspense, lazy, useCallback } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { BearLoader } from './components/BearLoader';
import { Topbar } from './components/Topbar/Topbar';
import { Sidebar } from './components/Sidebar';
import { PageBreadcrumbs } from './components/PageBreadcrumbs';
import { ComponentSandboxLink } from './components/ComponentSandboxLink';
import { DocPageNav } from './components/DocPageNav';
import { DocFrame } from './components/DocFrame/DocFrame';
import { DocsVersionProvider } from './context/DocsVersionContext';
import { RouteSEO } from './components/RouteSEO';
import { useNpmPackageVersion } from './hooks/useNpmPackageVersion';

// Lazy load pages - Getting Started
const IntroductionPage = lazy(() => import('./pages/Introduction'));
const WhatsNew124Page = lazy(() => import('./pages/WhatsNew124'));
const ChangelogPage = lazy(() => import('./pages/Changelog'));
const SkillsPage = lazy(() => import('./pages/Skills'));
const FormsDocsPage = lazy(() => import('./pages/docs/FormsDocs'));
const CliDocsPage = lazy(() => import('./pages/docs/CliDocs'));
const PackageImportsDocsPage = lazy(() => import('./pages/docs/PackageImportsDocs'));
const LibrariesPage = lazy(() => import('./pages/Libraries'));
const PricingPage = lazy(() => import('./pages/Pricing'));
const AboutPage = lazy(() => import('./pages/About'));
const BlogPage = lazy(() => import('./pages/Blog'));
const BlogArticlePage = lazy(() => import('./pages/Blog/BlogArticle'));
const ProductPage = lazy(() => import('./pages/Products'));
const DarkModeDocsPage = lazy(() => import('./pages/docs/DarkModeDocs'));
const JavaScriptDocsPage = lazy(() => import('./pages/docs/JavaScriptDocs'));
const NextJsDocsPage = lazy(() => import('./pages/docs/NextJsDocs'));
const RegistryGithubDocsPage = lazy(() => import('./pages/docs/RegistryGithubDocs'));
const RegistryMcpDocsPage = lazy(() => import('./pages/docs/RegistryMcpDocs'));
const RegistryDirectoryDocsPage = lazy(() => import('./pages/docs/RegistryDirectoryDocs'));
const InstallationPage = lazy(() => import('./pages/Installation'));
const ThemingPage = lazy(() => import('./pages/Theming'));
const TypeScriptPage = lazy(() => import('./pages/TypeScript'));

// Layout Components
const ContainerPage = lazy(() => import('./pages/components/Container'));
const GridPage = lazy(() => import('./pages/components/Grid'));
const FlexPage = lazy(() => import('./pages/components/Flex'));
const PaperPage = lazy(() => import('./pages/components/Paper'));
const DividerPage = lazy(() => import('./pages/components/Divider'));

// Input Components
const ButtonPage = lazy(() => import('./pages/components/Button'));
const ButtonGroupPage = lazy(() => import('./pages/components/ButtonGroup'));
const FabPage = lazy(() => import('./pages/components/Fab'));
const InputPage = lazy(() => import('./pages/components/Input'));
const SelectPage = lazy(() => import('./pages/components/Select'));
const TreeSelectPage = lazy(() => import('./pages/components/TreeSelectPage'));
const CheckboxPage = lazy(() => import('./pages/components/Checkbox'));
const RadioPage = lazy(() => import('./pages/components/Radio'));
const SwitchPage = lazy(() => import('./pages/components/Switch'));
const RatingPage = lazy(() => import('./pages/components/Rating'));
const AutocompletePage = lazy(() => import('./pages/components/Autocomplete'));
const MultiSelectPage = lazy(() => import('./pages/components/MultiSelect'));
const TransferListPage = lazy(() => import('./pages/components/TransferList'));

// Data Display Components
const TypographyPage = lazy(() => import('./pages/components/Typography'));
const AvatarPage = lazy(() => import('./pages/components/Avatar'));
const BadgePage = lazy(() => import('./pages/components/Badge'));
const CardPage = lazy(() => import('./pages/components/Card'));
const ListPage = lazy(() => import('./pages/components/List'));
const DataTablePage = lazy(() => import('./pages/components/DataTable'));
const TooltipPage = lazy(() => import('./pages/components/Tooltip'));
const CarouselPage = lazy(() => import('./pages/components/Carousel'));

// Feedback Components
const AlertPage = lazy(() => import('./pages/components/Alert'));
const ToastPage = lazy(() => import('./pages/components/Toast'));
const SkeletonPage = lazy(() => import('./pages/components/Skeleton'));
const SpinnerPage = lazy(() => import('./pages/components/Spinner'));
const ProgressPage = lazy(() => import('./pages/components/Progress'));
const BearLoaderPage = lazy(() => import('./pages/components/BearLoaderPage'));
const ModalPage = lazy(() => import('./pages/components/Modal'));
const ModalsProviderPage = lazy(() => import('./pages/components/ModalsProvider'));
const ContextMenuPage = lazy(() => import('./pages/components/ContextMenuPage'));
const DrawerPage = lazy(() => import('./pages/components/Drawer'));

// New Components
const SliderPage = lazy(() => import('./pages/components/Slider'));
const PaginationPage = lazy(() => import('./pages/components/Pagination'));

// Date & Time Components
const CalendarPage = lazy(() => import('./pages/components/Calendar'));
const DatePickerPage = lazy(() => import('./pages/components/DatePicker'));
const DateRangePickerPage = lazy(() => import('./pages/components/DateRangePicker'));
const TimePickerPage = lazy(() => import('./pages/components/TimePicker'));
const PhoneInputPage = lazy(() => import('./pages/components/PhoneInput'));
const CreditInputPage = lazy(() => import('./pages/components/CreditInput'));
const CascaderPage = lazy(() => import('./pages/components/Cascader'));
const FormPage = lazy(() => import('./pages/components/Form'));
const NotificationCenterPage = lazy(() => import('./pages/components/NotificationCenter'));
const CommandPalettePage = lazy(() => import('./pages/components/CommandPalette'));

// Navigation Components (Additional)
const BreadcrumbsPage = lazy(() => import('./pages/components/Breadcrumbs'));
const StepperPage = lazy(() => import('./pages/components/Stepper'));
const AppBarPage = lazy(() => import('./pages/components/AppBar'));
const BottomNavigationPage = lazy(() => import('./pages/components/BottomNavigation'));

// Advanced Components
const PopoverPage = lazy(() => import('./pages/components/Popover'));
const ChipPage = lazy(() => import('./pages/components/Chip'));
const BiometricPage = lazy(() => import('./pages/components/BiometricPage'));
const TreeViewPage = lazy(() => import('./pages/components/TreeView'));
const TimelinePage = lazy(() => import('./pages/components/Timeline'));
const FileUploadPage = lazy(() => import('./pages/components/FileUpload'));
const NumberInputPage = lazy(() => import('./pages/components/NumberInput'));
const OTPInputPage = lazy(() => import('./pages/components/OTPInput'));
const ColorPickerPage = lazy(() => import('./pages/components/ColorPicker'));
const StatisticPage = lazy(() => import('./pages/components/Statistic'));
const EmptyStatePage = lazy(() => import('./pages/components/EmptyState'));
const ImagePage = lazy(() => import('./pages/components/Image'));
const ImageGalleryPage = lazy(() => import('./pages/components/ImageGalleryPage'));
const ScrollAreaPage = lazy(() => import('./pages/components/ScrollArea'));
const ResizablePanelPage = lazy(() => import('./pages/components/ResizablePanelPage'));
const ResizableTextareaPage = lazy(() => import('./pages/components/ResizableTextareaPage'));
const FileTreePage = lazy(() => import('./pages/components/FileTreePage'));
const CollapsiblePage = lazy(() => import('./pages/components/Collapsible'));
const SidebarPage = lazy(() => import('./pages/components/Sidebar'));
const ColumnsPage = lazy(() => import('./pages/components/Columns'));
const KbdPage = lazy(() => import('./pages/components/Kbd'));
const CopyButtonPage = lazy(() => import('./pages/components/CopyButton'));

// New Components
const BoxPage = lazy(() => import('./pages/components/Box'));
const EmPage = lazy(() => import('./pages/components/Em'));
const HighlightPage = lazy(() => import('./pages/components/Highlight'));
const MarkPage = lazy(() => import('./pages/components/Mark'));
const CodeBlockPage = lazy(() => import('./pages/components/CodeBlockPage'));
const HoverCardPage = lazy(() => import('./pages/components/HoverCard'));
const EditablePage = lazy(() => import('./pages/components/Editable'));
const ActiveBarPage = lazy(() => import('./pages/components/ActiveBar'));
const RichEditorPage = lazy(() => import('./pages/components/RichEditor'));
const SignPadPage = lazy(() => import('./pages/components/SignPad'));

// Navigation Components
const LinkPage = lazy(() => import('./pages/components/Link'));
const TabsPage = lazy(() => import('./pages/components/Tabs'));
const AccordionPage = lazy(() => import('./pages/components/Accordion'));
const MenuPage = lazy(() => import('./pages/components/Menu'));
const DropdownPage = lazy(() => import('./pages/components/Dropdown'));
const SpeedDialPage = lazy(() => import('./pages/components/SpeedDial'));

// Charts & Graphs
const ChartPage = lazy(() => import('./pages/components/ChartPage'));
const SparklinePage = lazy(() => import('./pages/components/Sparkline'));
const GaugePage = lazy(() => import('./pages/components/Gauge'));

// Animation Hooks
const UseSlidePage = lazy(() => import('./pages/hooks/UseSlide'));
const UseParallaxPage = lazy(() => import('./pages/hooks/UseParallax'));
const UseBouncePage = lazy(() => import('./pages/hooks/UseBounce'));
const UseFloatPage = lazy(() => import('./pages/hooks/UseFloat'));
const UsePulsePage = lazy(() => import('./pages/hooks/UsePulse'));
const UseShakePage = lazy(() => import('./pages/hooks/UseShake'));

// Utility Hooks
const UseClipboardPage = lazy(() => import('./pages/hooks/UseClipboard'));
const UseDebouncePage = lazy(() => import('./pages/hooks/UseDebounce'));
const UseThrottlePage = lazy(() => import('./pages/hooks/UseThrottle'));
const UseLocalStoragePage = lazy(() => import('./pages/hooks/UseLocalStorage'));
const UseKeyPressPage = lazy(() => import('./pages/hooks/UseKeyPress'));
const UseIntersectionObserverPage = lazy(() => import('./pages/hooks/UseIntersectionObserver'));
const UseDragDropPage = lazy(() => import('./pages/hooks/UseDragDrop'));
const UseLazyLoadPage = lazy(() => import('./pages/hooks/UseLazyLoad'));

// Responsive Hooks
const UseMediaQueryPage = lazy(() => import('./pages/hooks/UseMediaQuery'));

// New v1.0.9 Hooks
const UseOnlinePage = lazy(() => import('./pages/hooks/UseOnline'));
const UseIdlePage = lazy(() => import('./pages/hooks/UseIdle'));
const UseLongPressPage = lazy(() => import('./pages/hooks/UseLongPress'));
const UseWebSocketPage = lazy(() => import('./pages/hooks/UseWebSocket'));
const UsePageVisibilityPage = lazy(() => import('./pages/hooks/UsePageVisibility'));

// New v1.0.7 Components
const SegmentedControlPage = lazy(() => import('./pages/components/SegmentedControl'));
const TagsInputPage = lazy(() => import('./pages/components/TagsInput'));
const BottomSheetPage = lazy(() => import('./pages/components/BottomSheet'));
const SliderRangePage = lazy(() => import('./pages/components/SliderRange'));
const MentionsInputPage = lazy(() => import('./pages/components/MentionsInput'));
const KanbanPage = lazy(() => import('./pages/components/Kanban'));
const EmojiPickerPage = lazy(() => import('./pages/components/EmojiPicker'));
const VirtualListPage = lazy(() => import('./pages/components/VirtualList'));

// New v1.0.8+ Components
const BackTopPage = lazy(() => import('./pages/components/BackTop'));
const ConfettiPage = lazy(() => import('./pages/components/Confetti'));
const TourPage = lazy(() => import('./pages/components/Tour'));
const QRCodePage = lazy(() => import('./pages/components/QRCode'));

// New v1.0.9 Components
const JsonViewerPage = lazy(() => import('./pages/components/JsonViewer'));
const DiffViewerPage = lazy(() => import('./pages/components/DiffViewer'));
const DiffSquaresPage = lazy(() => import('./pages/components/DiffSquares'));
const ChatPage = lazy(() => import('./pages/components/ChatPage'));
const FloatingChatPage = lazy(() => import('./pages/components/FloatingChatPage'));
const MessageListPage = lazy(() => import('./pages/components/MessageListPage'));
const AiChatPage = lazy(() => import('./pages/components/AiChatPage'));
const PromptComposerPage = lazy(() => import('./pages/components/PromptComposerPage'));
const StreamingMessagePage = lazy(() => import('./pages/components/StreamingMessagePage'));
const ThinkingBlockPage = lazy(() => import('./pages/components/ThinkingBlockPage'));
const ThemeSwitcherPage = lazy(() => import('./pages/components/ThemeSwitcherPage'));
const TerminalPage = lazy(() => import('./pages/components/TerminalPage'));

// New v1.0.9 - Map, CodeEditor, Cropper, Carousel, Animation
const MapPage = lazy(() => import('./pages/components/MapPage'));
const CodeEditorPage = lazy(() => import('./pages/components/CodeEditorPage'));
const CropperPage = lazy(() => import('./pages/components/CropperPage'));
const TransitionPage = lazy(() => import('./pages/components/TransitionPage'));

// New v1.0.9+ Components - Masonry, Watermark, Marquee, etc.
const MasonryPage = lazy(() => import('./pages/components/MasonryPage'));
const WatermarkPage = lazy(() => import('./pages/components/WatermarkPage'));
const MarqueePage = lazy(() => import('./pages/components/MarqueePage'));
const CountdownTimerPage = lazy(() => import('./pages/components/CountdownTimerPage'));
const SpotlightPage = lazy(() => import('./pages/components/SpotlightPage'));
const TypewriterPage = lazy(() => import('./pages/components/TypewriterPage'));
const DockPage = lazy(() => import('./pages/components/DockPage'));
const GradientTextPage = lazy(() => import('./pages/components/GradientTextPage'));
const NavigableSelectPage = lazy(() => import('./pages/components/NavigableSelectPage'));

// v1.1.3 Components
const PasswordInputPage = lazy(() => import('./pages/components/PasswordInput'));
const AlertDialogPage = lazy(() => import('./pages/components/AlertDialog'));
const InputGroupPage = lazy(() => import('./pages/components/InputGroup'));
const FormFieldPage = lazy(() => import('./pages/components/FormFieldPage'));
const FormControlPage = lazy(() => import('./pages/components/FormControl'));
const ToggleButtonPage = lazy(() => import('./pages/components/ToggleButton'));
const ToggleGroupPage = lazy(() => import('./pages/components/ToggleGroup'));
const SnackbarPage = lazy(() => import('./pages/components/Snackbar'));
const AspectRatioPage = lazy(() => import('./pages/components/AspectRatioPage'));

// v1.1.3 New Components
const NumberFormatterPage = lazy(() => import('./pages/components/NumberFormatterPage'));
const InfiniteScrollPage = lazy(() => import('./pages/components/InfiniteScrollPage'));
const ColorSwatchPage = lazy(() => import('./pages/components/ColorSwatchPage'));
const SplitButtonPage = lazy(() => import('./pages/components/SplitButtonPage'));

// v1.1.3 New Components (batch 2)
const PopconfirmPage = lazy(() => import('./pages/components/PopconfirmPage'));
const ResultPage = lazy(() => import('./pages/components/ResultPage'));
const DescriptionsPage = lazy(() => import('./pages/components/DescriptionsPage'));
const AnchorPage = lazy(() => import('./pages/components/AnchorPage'));
const AffixPage = lazy(() => import('./pages/components/AffixPage'));
const RingProgressPage = lazy(() => import('./pages/components/RingProgressPage'));
const SpoilerPage = lazy(() => import('./pages/components/SpoilerPage'));
const LoadingOverlayPage = lazy(() => import('./pages/components/LoadingOverlayPage'));
const BlockquotePage = lazy(() => import('./pages/components/BlockquotePage'));
const IndicatorPage = lazy(() => import('./pages/components/IndicatorPage'));
const CheckboxCardPage = lazy(() => import('./pages/components/CheckboxCardPage'));
const RadioCardPage = lazy(() => import('./pages/components/RadioCardPage'));
const ActionIconPage = lazy(() => import('./pages/components/ActionIconPage'));
const FieldsetPage = lazy(() => import('./pages/components/FieldsetPage'));

// New library components
const PageNavPage = lazy(() => import('./pages/components/PageNavPage'));
const PropsPlaygroundPage = lazy(() => import('./pages/components/PropsPlaygroundPage'));

// v1.2.0 Components
const ThemeIconPage = lazy(() => import('./pages/components/ThemeIconPage'));
const CloseButtonPage = lazy(() => import('./pages/components/CloseButtonPage'));
const OverlayPage = lazy(() => import('./pages/components/OverlayPage'));

// v1.2.3 Components
const AnimatedCounterPage = lazy(() => import('./pages/components/AnimatedCounterPage'));
const GlowCardPage = lazy(() => import('./pages/components/GlowCardPage'));
const MediaPlayerPage = lazy(() => import('./pages/components/MediaPlayerPage'));
const HeatmapPage = lazy(() => import('./pages/components/HeatmapPage'));
const TagCloudPage = lazy(() => import('./pages/components/TagCloudPage'));
const CurrencyInputPage = lazy(() => import('./pages/components/CurrencyInputPage'));
const TimelineChartPage = lazy(() => import('./pages/components/TimelineChartPage'));
const ImageAnnotationPage = lazy(() => import('./pages/components/ImageAnnotationPage'));

// Guides
const ResponsiveUiPage = lazy(() => import('./pages/guides/ResponsiveUi'));
const MinimizeBundlePage = lazy(() => import('./pages/guides/MinimizeBundle'));
const ServerRenderingPage = lazy(() => import('./pages/guides/ServerRendering'));
const AccessibilityPage = lazy(() => import('./pages/guides/Accessibility'));
const GuideArticlePage = lazy(() => import('./pages/docs/GuideArticle'));
const McpDocsPage = lazy(() => import('./pages/docs/McpDocs'));
const FaqDocsPage = lazy(() => import('./pages/docs/FaqDocs'));
const VersionsDocsPage = lazy(() => import('./pages/docs/VersionsDocs'));
const ThemeViewerPage = lazy(() => import('./pages/docs/ThemeViewer'));

// API
const ApiOverviewPage = lazy(() => import('./pages/api/Overview'));
const ApiComponentPage = lazy(() => import('./pages/api/ComponentApi'));

// Components Overview
const ComponentsOverviewPage = lazy(() => import('./pages/ComponentsOverview'));
const StorybookPage = lazy(() => import('./pages/Storybook'));
const ActivityItemPage = lazy(() => import('./pages/components/ActivityItemPage'));
const ApprovalCardPage = lazy(() => import('./pages/components/ApprovalCardPage'));
const ArtifactCardPage = lazy(() => import('./pages/components/ArtifactCardPage'));
const CardSkeletonPage = lazy(() => import('./pages/components/CardSkeletonPage'));
const ChatBubblePage = lazy(() => import('./pages/components/ChatBubblePage'));
const ChatErrorPage = lazy(() => import('./pages/components/ChatErrorPage'));
const CitationListPage = lazy(() => import('./pages/components/CitationListPage'));
const ContextMeterPage = lazy(() => import('./pages/components/ContextMeterPage'));
const FormSkeletonPage = lazy(() => import('./pages/components/FormSkeletonPage'));
const MessageActionsPage = lazy(() => import('./pages/components/MessageActionsPage'));
const ModelSelectPage = lazy(() => import('./pages/components/ModelSelectPage'));
const PromptSuggestionsPage = lazy(() => import('./pages/components/PromptSuggestionsPage'));
const StatCardPage = lazy(() => import('./pages/components/StatCardPage'));
const TableSkeletonPage = lazy(() => import('./pages/components/TableSkeletonPage'));
const ToolCallPage = lazy(() => import('./pages/components/ToolCallPage'));
const CategoryLandingPage = lazy(() => import('./pages/components/CategoryLanding'));
const BackdropPage = lazy(() => import('./pages/components/Backdrop'));
const ChipGroupPage = lazy(() => import('./pages/components/ChipGroup'));
const StackPage = lazy(() => import('./pages/components/Stack'));
const LabelPage = lazy(() => import('./pages/components/Label'));
const MeterPage = lazy(() => import('./pages/components/Meter'));
const NoSsrPage = lazy(() => import('./pages/components/NoSsr'));
const ClickAwayListenerPage = lazy(() => import('./pages/components/ClickAwayListener'));
const ToolbarPage = lazy(() => import('./pages/components/Toolbar'));
const TablePage = lazy(() => import('./pages/components/Table'));
const OverflowListPage = lazy(() => import('./pages/components/OverflowList'));
const SplitterPage = lazy(() => import('./pages/components/Splitter'));
const MenubarPage = lazy(() => import('./pages/components/Menubar'));
const ScatterChartPage = lazy(() => import('./pages/components/ScatterChart'));
const TreemapChartPage = lazy(() => import('./pages/components/TreemapChart'));
const MonthPickerPage = lazy(() => import('./pages/components/MonthPicker'));
const WeekPickerPage = lazy(() => import('./pages/components/WeekPicker'));
const DateTimePickerPage = lazy(() => import('./pages/components/DateTimePicker'));

// Store
const StorePage = lazy(() => import('./pages/Store'));

// Utilities
const IconsPage = lazy(() => import('./pages/Icons'));
const HooksPage = lazy(() => import('./pages/Hooks'));
const RoadmapPage = lazy(() => import('./pages/Roadmap'));
const TemplatesPage = lazy(() => import('./pages/Templates'));
const DashboardKitPage = lazy(() => import('./pages/templates/DashboardKit'));
const FormKitPage = lazy(() => import('./pages/templates/FormKit'));
const AuthKitPage = lazy(() => import('./pages/templates/AuthKit'));
const PageHeaderPage = lazy(() => import('./pages/components/PageHeader'));
const AppShellPage = lazy(() => import('./pages/components/AppShell'));
const BannerPage = lazy(() => import('./pages/components/Banner'));

// Customization
const CustomizationOverviewPage = lazy(() => import('./pages/customization/Overview'));
const CustomizationPalettePage = lazy(() => import('./pages/customization/Palette'));
const CustomizationTypographyPage = lazy(() => import('./pages/customization/TypographyCustomization'));
const CustomizationSpacingPage = lazy(() => import('./pages/customization/Spacing'));
const CustomizationBreakpointsPage = lazy(() => import('./pages/customization/Breakpoints'));
const CustomizationZIndexPage = lazy(() => import('./pages/customization/ZIndex'));
const CustomizationDarkModePage = lazy(() => import('./pages/customization/DarkMode'));
const CustomizationCssVariablesPage = lazy(() => import('./pages/customization/CssVariables'));
const CustomizationCustomComponentsPage = lazy(() => import('./pages/customization/CustomComponents'));

// Fallback for lazy loading
const PageLoader = () => (
  <div className="flex items-center justify-center h-64">
    <div className="animate-spin rounded-full h-8 w-8 border-2 border-bear-500 border-t-transparent" />
  </div>
);

// Height constants
const TOPBAR_HEIGHT = 56;
const BANNER_HEIGHT = 40;
const PROMO_HEIGHT = 44;

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [promoVisible, setPromoVisible] = useState(true);

  const topOffset = TOPBAR_HEIGHT
    + (bannerVisible ? BANNER_HEIGHT : 0)
    + (promoVisible ? PROMO_HEIGHT : 0);

  // Show loader on initial load
  useEffect(() => {
    const hasLoaded = sessionStorage.getItem('bear-portal-loaded');
    if (hasLoaded) {
      setIsLoading(false);
    }
  }, []);

  const handleLoaderComplete = () => {
    setIsLoading(false);
    sessionStorage.setItem('bear-portal-loaded', 'true');
  };

  const handleBannerVisibilityChange = useCallback((visible: boolean) => {
    setBannerVisible(visible);
  }, []);

  const handlePromoVisibilityChange = useCallback((visible: boolean) => {
    setPromoVisible(visible);
  }, []);

  if (isLoading) {
    return <BearLoader onComplete={handleLoaderComplete} duration={600} />;
  }

  return (
    <DocsVersionProvider>
      <PortalLayout
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        topOffset={topOffset}
        onBannerVisibilityChange={handleBannerVisibilityChange}
        onPromoVisibilityChange={handlePromoVisibilityChange}
      />
    </DocsVersionProvider>
  );
}

interface PortalLayoutProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  topOffset: number;
  onBannerVisibilityChange: (visible: boolean) => void;
  onPromoVisibilityChange: (visible: boolean) => void;
}

function PortalLayout({
  sidebarOpen,
  setSidebarOpen,
  topOffset,
  onBannerVisibilityChange,
  onPromoVisibilityChange,
}: PortalLayoutProps) {
  const location = useLocation();
  const isLanding = location.pathname === '/';
  const isStorybook = location.pathname === '/storybook';
  const isWide = isLanding || isStorybook || location.pathname.startsWith('/products');
  const { version } = useNpmPackageVersion();
  const banner = {
    id: `bear-${version}`,
    message: `Bear v${version} — Drawer close effects, bear-icons, and new chart views.`,
    link: '/whats-new',
    linkText: "See what's new",
  };

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname, setSidebarOpen]);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <RouteSEO />
      <Topbar
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        banner={banner}
        onBannerVisibilityChange={onBannerVisibilityChange}
        onPromoVisibilityChange={onPromoVisibilityChange}
      />

      <div
        className="flex"
        style={{ paddingTop: `${topOffset}px` }}
      >
        {/* Sidebar: always available on mobile (via hamburger), hidden on landing for desktop */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          topOffset={topOffset}
          hiddenDesktop={isLanding}
        />

        <main className="flex-1 min-w-0">
          <div
            className={
              isStorybook
                ? 'w-full px-2 sm:px-4 py-4'
                : isWide
                  ? 'max-w-7xl mx-auto px-3.5 sm:px-6 py-5 sm:py-10'
                  : 'w-full px-3.5 sm:px-6 lg:px-10 py-5 sm:py-10 doc-layout'
            }
          >
            {!isLanding && !isStorybook && (
              <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-2 min-w-0 max-w-full">
                <PageBreadcrumbs />
                <div className="shrink-0">
                  <ComponentSandboxLink />
                </div>
              </div>
            )}
            <DocFrame>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<IntroductionPage />} />
                <Route path="/whats-new" element={<WhatsNew124Page />} />
                <Route path="/storybook" element={<StorybookPage />} />
                <Route path="/changelog" element={<ChangelogPage />} />
                <Route path="/skills" element={<SkillsPage />} />
                <Route path="/docs/forms" element={<FormsDocsPage />} />
                <Route path="/docs/cli" element={<CliDocsPage />} />
                <Route path="/docs/package-imports" element={<PackageImportsDocsPage />} />
                <Route path="/libraries" element={<LibrariesPage />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/products/:productId" element={<ProductPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/blog/:articleId" element={<BlogArticlePage />} />
                <Route path="/docs/dark-mode" element={<DarkModeDocsPage />} />
                <Route path="/docs/javascript" element={<JavaScriptDocsPage />} />
                <Route path="/docs/nextjs" element={<NextJsDocsPage />} />
                <Route path="/docs/directory" element={<RegistryDirectoryDocsPage />} />
                <Route path="/docs/registry/github" element={<RegistryGithubDocsPage />} />
                <Route path="/docs/registry/mcp" element={<RegistryMcpDocsPage />} />
                <Route path="/installation" element={<InstallationPage />} />
                <Route path="/theming" element={<ThemingPage />} />
                <Route path="/typescript" element={<TypeScriptPage />} />
                
                <Route path="/components" element={<ComponentsOverviewPage />} />
                <Route path="/components/category/:categorySlug" element={<CategoryLandingPage />} />
                <Route path="/components/backdrop" element={<BackdropPage />} />
                <Route path="/components/chip-group" element={<ChipGroupPage />} />
                <Route path="/components/stack" element={<StackPage />} />
                <Route path="/components/label" element={<LabelPage />} />
                <Route path="/components/meter" element={<MeterPage />} />
                <Route path="/components/no-ssr" element={<NoSsrPage />} />
                <Route path="/components/click-away-listener" element={<ClickAwayListenerPage />} />
                <Route path="/components/toolbar" element={<ToolbarPage />} />
                <Route path="/components/table" element={<TablePage />} />
                <Route path="/components/overflow-list" element={<OverflowListPage />} />
                <Route path="/components/splitter" element={<SplitterPage />} />
                <Route path="/components/menubar" element={<MenubarPage />} />
                <Route path="/components/scatter-chart" element={<ScatterChartPage />} />
                <Route path="/components/treemap-chart" element={<TreemapChartPage />} />
                <Route path="/components/month-picker" element={<MonthPickerPage />} />
                <Route path="/components/week-picker" element={<WeekPickerPage />} />
                <Route path="/components/date-time-picker" element={<DateTimePickerPage />} />
                <Route path="/components/container" element={<ContainerPage />} />
                <Route path="/components/grid" element={<GridPage />} />
                <Route path="/components/flex" element={<FlexPage />} />
                <Route path="/components/paper" element={<PaperPage />} />
                <Route path="/components/divider" element={<DividerPage />} />
                
                <Route path="/components/button" element={<ButtonPage />} />
                <Route path="/components/button-group" element={<ButtonGroupPage />} />
                <Route path="/components/fab" element={<FabPage />} />
                <Route path="/components/input" element={<InputPage />} />
                <Route path="/components/form-field" element={<FormFieldPage />} />
                <Route path="/components/form-control" element={<FormControlPage />} />
                <Route path="/components/toggle-button" element={<ToggleButtonPage />} />
                <Route path="/components/toggle-group" element={<ToggleGroupPage />} />
                <Route path="/components/aspect-ratio" element={<AspectRatioPage />} />
                <Route path="/components/select" element={<SelectPage />} />
                <Route path="/components/tree-select" element={<TreeSelectPage />} />
                <Route path="/components/checkbox" element={<CheckboxPage />} />
                <Route path="/components/radio" element={<RadioPage />} />
                <Route path="/components/switch" element={<SwitchPage />} />
                <Route path="/components/slider" element={<SliderPage />} />
                <Route path="/components/rating" element={<RatingPage />} />
                <Route path="/components/autocomplete" element={<AutocompletePage />} />
                <Route path="/components/multi-select" element={<MultiSelectPage />} />
                <Route path="/components/transfer-list" element={<TransferListPage />} />
                
                <Route path="/components/typography" element={<TypographyPage />} />
                <Route path="/components/avatar" element={<AvatarPage />} />
                <Route path="/components/badge" element={<BadgePage />} />
                <Route path="/components/card" element={<CardPage />} />
                <Route path="/components/list" element={<ListPage />} />
                <Route path="/components/data-table" element={<DataTablePage />} />
                <Route path="/components/tooltip" element={<TooltipPage />} />
                <Route path="/components/carousel" element={<CarouselPage />} />
                <Route path="/components/pagination" element={<PaginationPage />} />
                
                <Route path="/components/alert" element={<AlertPage />} />
                <Route path="/components/toast" element={<ToastPage />} />
                <Route path="/components/snackbar" element={<SnackbarPage />} />
                <Route path="/components/skeleton" element={<SkeletonPage />} />
                <Route path="/components/spinner" element={<SpinnerPage />} />
                <Route path="/components/progress" element={<ProgressPage />} />
                <Route path="/components/bear-loader" element={<BearLoaderPage />} />
                <Route path="/components/modal" element={<ModalPage />} />
                <Route path="/components/modals-provider" element={<ModalsProviderPage />} />
                <Route path="/components/context-menu" element={<ContextMenuPage />} />
                <Route path="/components/drawer" element={<DrawerPage />} />
                
                <Route path="/components/link" element={<LinkPage />} />
                <Route path="/components/tabs" element={<TabsPage />} />
                <Route path="/components/accordion" element={<AccordionPage />} />
                <Route path="/components/menu" element={<MenuPage />} />
                <Route path="/components/dropdown" element={<DropdownPage />} />
                <Route path="/components/speed-dial" element={<SpeedDialPage />} />
                <Route path="/components/breadcrumbs" element={<BreadcrumbsPage />} />
                <Route path="/components/stepper" element={<StepperPage />} />
                <Route path="/components/app-bar" element={<AppBarPage />} />
                <Route path="/components/bottom-navigation" element={<BottomNavigationPage />} />
                
                <Route path="/components/calendar" element={<CalendarPage />} />
                <Route path="/components/date-picker" element={<DatePickerPage />} />
                <Route path="/components/date-range-picker" element={<DateRangePickerPage />} />
                <Route path="/components/time-picker" element={<TimePickerPage />} />
                <Route path="/components/phone-input" element={<PhoneInputPage />} />
                <Route path="/components/credit-input" element={<CreditInputPage />} />
                <Route path="/components/cascader" element={<CascaderPage />} />
                <Route path="/components/form" element={<FormPage />} />
                <Route path="/components/notification-center" element={<NotificationCenterPage />} />
                <Route path="/components/command-palette" element={<CommandPalettePage />} />
                
                <Route path="/components/popover" element={<PopoverPage />} />
                <Route path="/components/chip" element={<ChipPage />} />
                <Route path="/components/biometric" element={<BiometricPage />} />
                <Route path="/components/tree-view" element={<TreeViewPage />} />
                <Route path="/components/timeline" element={<TimelinePage />} />
                <Route path="/components/file-upload" element={<FileUploadPage />} />
                <Route path="/components/number-input" element={<NumberInputPage />} />
                <Route path="/components/otp-input" element={<OTPInputPage />} />
                <Route path="/components/color-picker" element={<ColorPickerPage />} />
                <Route path="/components/statistic" element={<StatisticPage />} />
                <Route path="/components/empty-state" element={<EmptyStatePage />} />
                <Route path="/components/image" element={<ImagePage />} />
                <Route path="/components/image-gallery" element={<ImageGalleryPage />} />
                <Route path="/components/number-formatter" element={<NumberFormatterPage />} />
                <Route path="/components/infinite-scroll" element={<InfiniteScrollPage />} />
                <Route path="/components/color-swatch" element={<ColorSwatchPage />} />
                <Route path="/components/split-button" element={<SplitButtonPage />} />
                <Route path="/components/scroll-area" element={<ScrollAreaPage />} />
                <Route path="/components/resizable-panel" element={<ResizablePanelPage />} />
                <Route path="/components/file-tree" element={<FileTreePage />} />
                <Route path="/components/resizable-textarea" element={<ResizableTextareaPage />} />
                <Route path="/components/collapsible" element={<CollapsiblePage />} />
                <Route path="/components/kbd" element={<KbdPage />} />
                <Route path="/components/copy-button" element={<CopyButtonPage />} />
                <Route path="/components/sidebar" element={<SidebarPage />} />
                <Route path="/components/columns" element={<ColumnsPage />} />
                <Route path="/components/box" element={<BoxPage />} />
                <Route path="/components/em" element={<EmPage />} />
                <Route path="/components/highlight" element={<HighlightPage />} />
                <Route path="/components/mark" element={<MarkPage />} />
                <Route path="/components/code-block" element={<CodeBlockPage />} />
                <Route path="/components/hover-card" element={<HoverCardPage />} />
                <Route path="/components/editable" element={<EditablePage />} />
                <Route path="/components/active-bar" element={<ActiveBarPage />} />
                <Route path="/components/rich-editor" element={<RichEditorPage />} />
                <Route path="/components/sign-pad" element={<SignPadPage />} />
                <Route path="/components/segmented-control" element={<SegmentedControlPage />} />
                <Route path="/components/tags-input" element={<TagsInputPage />} />
                <Route path="/components/bottom-sheet" element={<BottomSheetPage />} />
                <Route path="/components/slider-range" element={<SliderRangePage />} />
                <Route path="/components/mentions-input" element={<MentionsInputPage />} />
                <Route path="/components/kanban" element={<KanbanPage />} />
                <Route path="/components/emoji-picker" element={<EmojiPickerPage />} />
                <Route path="/components/virtual-list" element={<VirtualListPage />} />
                
                {/* v1.0.8 Components */}
                <Route path="/components/back-top" element={<BackTopPage />} />
                <Route path="/components/confetti" element={<ConfettiPage />} />
                <Route path="/components/tour" element={<TourPage />} />
                <Route path="/components/qr-code" element={<QRCodePage />} />
                
                {/* v1.0.9 Components */}
                <Route path="/components/json-viewer" element={<JsonViewerPage />} />
                <Route path="/components/diff-viewer" element={<DiffViewerPage />} />
                <Route path="/components/diff-squares" element={<DiffSquaresPage />} />
                <Route path="/components/chat" element={<ChatPage />} />
                <Route path="/components/floating-chat" element={<FloatingChatPage />} />
                <Route path="/components/message-list" element={<MessageListPage />} />
                <Route path="/components/ai-chat" element={<AiChatPage />} />
                <Route path="/components/prompt-composer" element={<PromptComposerPage />} />
                <Route path="/components/streaming-message" element={<StreamingMessagePage />} />
                <Route path="/components/thinking-block" element={<ThinkingBlockPage />} />
                <Route path="/components/theme-switcher" element={<ThemeSwitcherPage />} />
                <Route path="/components/chat-bubble" element={<ChatBubblePage />} />
                <Route path="/components/prompt-suggestions" element={<PromptSuggestionsPage />} />
                <Route path="/components/message-actions" element={<MessageActionsPage />} />
                <Route path="/components/chat-error" element={<ChatErrorPage />} />
                <Route path="/components/tool-call" element={<ToolCallPage />} />
                <Route path="/components/citation-list" element={<CitationListPage />} />
                <Route path="/components/approval-card" element={<ApprovalCardPage />} />
                <Route path="/components/model-select" element={<ModelSelectPage />} />
                <Route path="/components/context-meter" element={<ContextMeterPage />} />
                <Route path="/components/artifact-card" element={<ArtifactCardPage />} />
                <Route path="/components/card-skeleton" element={<CardSkeletonPage />} />
                <Route path="/components/form-skeleton" element={<FormSkeletonPage />} />
                <Route path="/components/table-skeleton" element={<TableSkeletonPage />} />
                <Route path="/components/stat-card" element={<StatCardPage />} />
                <Route path="/components/activity-item" element={<ActivityItemPage />} />
                <Route path="/components/terminal" element={<TerminalPage />} />
                
                {/* v1.0.9 - Media & Animation */}
                <Route path="/components/map" element={<MapPage />} />
                <Route path="/components/code-editor" element={<CodeEditorPage />} />
                <Route path="/components/cropper" element={<CropperPage />} />
                <Route path="/components/transition" element={<TransitionPage />} />
                <Route path="/components/masonry" element={<MasonryPage />} />
                <Route path="/components/watermark" element={<WatermarkPage />} />
                <Route path="/components/marquee" element={<MarqueePage />} />
                <Route path="/components/countdown-timer" element={<CountdownTimerPage />} />
                <Route path="/components/spotlight" element={<SpotlightPage />} />
                <Route path="/components/typewriter" element={<TypewriterPage />} />
                <Route path="/components/dock" element={<DockPage />} />
                <Route path="/components/gradient-text" element={<GradientTextPage />} />
                <Route path="/components/navigable-select" element={<NavigableSelectPage />} />
                
                {/* v1.1.3 Components */}
                <Route path="/components/password-input" element={<PasswordInputPage />} />
                <Route path="/components/alert-dialog" element={<AlertDialogPage />} />
                <Route path="/components/input-group" element={<InputGroupPage />} />
                <Route path="/components/popconfirm" element={<PopconfirmPage />} />
                <Route path="/components/result" element={<ResultPage />} />
                <Route path="/components/descriptions" element={<DescriptionsPage />} />
                <Route path="/components/anchor" element={<AnchorPage />} />
                <Route path="/components/affix" element={<AffixPage />} />
                <Route path="/components/ring-progress" element={<RingProgressPage />} />
                <Route path="/components/spoiler" element={<SpoilerPage />} />
                <Route path="/components/loading-overlay" element={<LoadingOverlayPage />} />
                <Route path="/components/blockquote" element={<BlockquotePage />} />
                <Route path="/components/indicator" element={<IndicatorPage />} />
                <Route path="/components/checkbox-card" element={<CheckboxCardPage />} />
                <Route path="/components/radio-card" element={<RadioCardPage />} />
                <Route path="/components/action-icon" element={<ActionIconPage />} />
                <Route path="/components/fieldset" element={<FieldsetPage />} />
                <Route path="/components/page-nav" element={<PageNavPage />} />
                <Route path="/components/props-playground" element={<PropsPlaygroundPage />} />
                
                {/* v1.2.0 Components */}
                <Route path="/components/theme-icon" element={<ThemeIconPage />} />
                <Route path="/components/close-button" element={<CloseButtonPage />} />
                <Route path="/components/overlay" element={<OverlayPage />} />
                
                {/* v1.2.3 Components */}
                <Route path="/components/animated-counter" element={<AnimatedCounterPage />} />
                <Route path="/components/glow-card" element={<GlowCardPage />} />
                <Route path="/components/media-player" element={<MediaPlayerPage />} />
                <Route path="/components/heatmap" element={<HeatmapPage />} />
                <Route path="/components/tag-cloud" element={<TagCloudPage />} />
                <Route path="/components/currency-input" element={<CurrencyInputPage />} />
                <Route path="/components/timeline-chart" element={<TimelineChartPage />} />
                <Route path="/components/image-annotation" element={<ImageAnnotationPage />} />
                
                {/* Charts & Graphs */}
                <Route path="/components/chart" element={<ChartPage />} />
                <Route path="/components/bar-chart" element={<ChartPage />} />
                <Route path="/components/stacked-chart" element={<ChartPage />} />
                <Route path="/components/line-chart" element={<ChartPage />} />
                <Route path="/components/area-chart" element={<ChartPage />} />
                <Route path="/components/pie-chart" element={<ChartPage />} />
                <Route path="/components/polar-chart" element={<ChartPage />} />
                <Route path="/components/donut-chart" element={<ChartPage />} />
                <Route path="/components/radar-chart" element={<ChartPage />} />
                <Route path="/components/funnel-chart" element={<ChartPage />} />
                <Route path="/components/sparkline" element={<SparklinePage />} />
                <Route path="/components/gauge" element={<GaugePage />} />
                
                {/* Animation Hooks */}
                <Route path="/hooks/use-slide" element={<UseSlidePage />} />
                <Route path="/hooks/use-parallax" element={<UseParallaxPage />} />
                <Route path="/hooks/use-bounce" element={<UseBouncePage />} />
                <Route path="/hooks/use-float" element={<UseFloatPage />} />
                <Route path="/hooks/use-pulse" element={<UsePulsePage />} />
                <Route path="/hooks/use-shake" element={<UseShakePage />} />
                
                {/* Utility Hooks */}
                <Route path="/hooks/use-clipboard" element={<UseClipboardPage />} />
                <Route path="/hooks/use-debounce" element={<UseDebouncePage />} />
                <Route path="/hooks/use-throttle" element={<UseThrottlePage />} />
                <Route path="/hooks/use-local-storage" element={<UseLocalStoragePage />} />
                <Route path="/hooks/use-key-press" element={<UseKeyPressPage />} />
                <Route path="/hooks/use-intersection-observer" element={<UseIntersectionObserverPage />} />
                <Route path="/hooks/use-drag-drop" element={<UseDragDropPage />} />
                <Route path="/hooks/use-lazy-load" element={<UseLazyLoadPage />} />
                
                {/* Responsive Hooks */}
                <Route path="/hooks/use-media-query" element={<UseMediaQueryPage />} />
                
                {/* v1.0.9 Hooks */}
                <Route path="/hooks/use-online" element={<UseOnlinePage />} />
                <Route path="/hooks/use-idle" element={<UseIdlePage />} />
                <Route path="/hooks/use-long-press" element={<UseLongPressPage />} />
                <Route path="/hooks/use-websocket" element={<UseWebSocketPage />} />
                <Route path="/hooks/use-page-visibility" element={<UsePageVisibilityPage />} />
                
                <Route path="/icons" element={<IconsPage />} />
                <Route path="/hooks" element={<HooksPage />} />
                <Route path="/roadmap" element={<RoadmapPage />} />
                <Route path="/templates" element={<TemplatesPage />} />
                <Route path="/templates/dashboard" element={<DashboardKitPage />} />
                <Route path="/templates/form" element={<FormKitPage />} />
                <Route path="/templates/auth" element={<AuthKitPage />} />
                <Route path="/components/page-header" element={<PageHeaderPage />} />
                <Route path="/components/app-shell" element={<AppShellPage />} />
                <Route path="/components/banner" element={<BannerPage />} />
                <Route path="/store" element={<StorePage />} />
                
                {/* Guides */}
                <Route path="/guides/responsive-ui" element={<ResponsiveUiPage />} />
                <Route path="/guides/minimize-bundle" element={<MinimizeBundlePage />} />
                <Route path="/guides/server-rendering" element={<ServerRenderingPage />} />
                <Route path="/guides/accessibility" element={<AccessibilityPage />} />
                
                {/* API */}
                <Route path="/api/overview" element={<ApiOverviewPage />} />
                <Route path="/api/:slug" element={<ApiComponentPage />} />
                
                {/* Customization */}
                <Route path="/customization/overview" element={<CustomizationOverviewPage />} />
                <Route path="/customization/palette" element={<CustomizationPalettePage />} />
                <Route path="/customization/typography" element={<CustomizationTypographyPage />} />
                <Route path="/customization/spacing" element={<CustomizationSpacingPage />} />
                <Route path="/customization/breakpoints" element={<CustomizationBreakpointsPage />} />
                <Route path="/customization/z-index" element={<CustomizationZIndexPage />} />
                <Route path="/customization/dark-mode" element={<CustomizationDarkModePage />} />
                <Route path="/customization/css-variables" element={<CustomizationCssVariablesPage />} />
                <Route path="/customization/custom-components" element={<CustomizationCustomComponentsPage />} />
                <Route path="/usage" element={<GuideArticlePage />} />
                <Route path="/support" element={<GuideArticlePage />} />
                <Route path="/docs/llms" element={<GuideArticlePage />} />
                <Route path="/showcase" element={<GuideArticlePage />} />
                <Route path="/vision" element={<GuideArticlePage />} />
                <Route path="/customization/overriding-structure" element={<GuideArticlePage />} />
                <Route path="/customization/color" element={<GuideArticlePage />} />
                <Route path="/customization/rtl" element={<GuideArticlePage />} />
                <Route path="/customization/shadow-dom" element={<GuideArticlePage />} />
                <Route path="/theme/components" element={<GuideArticlePage />} />
                <Route path="/customization/shape" element={<GuideArticlePage />} />
                <Route path="/customization/focus-visible" element={<GuideArticlePage />} />
                <Route path="/customization/transitions" element={<GuideArticlePage />} />
                <Route path="/customization/css-variables/usage" element={<GuideArticlePage />} />
                <Route path="/customization/css-variables/native-color" element={<GuideArticlePage />} />
                <Route path="/customization/css-variables/advanced" element={<GuideArticlePage />} />
                <Route path="/styles/cascade-layers" element={<GuideArticlePage />} />
                <Route path="/docs/mcp" element={<McpDocsPage />} />
                <Route path="/faq" element={<FaqDocsPage />} />
                <Route path="/versions" element={<VersionsDocsPage />} />
                <Route path="/theme/default" element={<ThemeViewerPage />} />
                
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
            <DocPageNav />
            </DocFrame>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;

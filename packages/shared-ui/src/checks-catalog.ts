import { createElement, type ReactNode } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { ActivityFeed } from "./components/activity-feed/ActivityFeed.tsx"
import { AgentActivity } from "./components/agent-activity/AgentActivity.tsx"
import { AgentMessage } from "./components/agent-message/AgentMessage.tsx"
import { AgentProposal } from "./components/agent-proposal/AgentProposal.tsx"
import { AgentStatus } from "./components/agent-status/AgentStatus.tsx"
import { Alert } from "./components/alert/Alert.tsx"
import { AlertDialog } from "./components/alert-dialog/AlertDialog.tsx"
import { ApprovalRequest } from "./components/approval-request/ApprovalRequest.tsx"
import { Breadcrumbs } from "./components/breadcrumbs/Breadcrumbs.tsx"
import { BulkActionBar } from "./components/bulk-action-bar/BulkActionBar.tsx"
import { CancellationControl } from "./components/cancellation-control/CancellationControl.tsx"
import { Card } from "./components/card/Card.tsx"
import { ChartContainer } from "./components/chart-container/ChartContainer.tsx"
import { CollapsibleSection } from "./components/collapsible-section/CollapsibleSection.tsx"
import { ColumnVisibilityControl } from "./components/column-visibility-control/ColumnVisibilityControl.tsx"
import { CommandMenu } from "./components/command-menu/CommandMenu.tsx"
import { ContentContainer } from "./components/content-container/ContentContainer.tsx"
import { ContextMenu } from "./components/context-menu/ContextMenu.tsx"
import { CurrencyInput } from "./components/currency-input/CurrencyInput.tsx"
import { DataGrid } from "./components/data-grid/DataGrid.tsx"
import { DataTable } from "./components/data-table/DataTable.tsx"
import { DatePicker } from "./components/date-picker/DatePicker.tsx"
import { daysInMonth } from "./components/date-picker/date-calendar.ts"
import { Dialog } from "./components/dialog/Dialog.tsx"
import { Drawer } from "./components/drawer/Drawer.tsx"
import { DropdownMenu } from "./components/dropdown-menu/DropdownMenu.tsx"
import { EmptyState } from "./components/empty-state/EmptyState.tsx"
import { ErrorState } from "./components/error-state/ErrorState.tsx"
import { ExecutionError } from "./components/execution-error/ExecutionError.tsx"
import { ExecutionProgress } from "./components/execution-progress/ExecutionProgress.tsx"
import { ExecutionResult } from "./components/execution-result/ExecutionResult.tsx"
import { ExecutionTimeline } from "./components/execution-timeline/ExecutionTimeline.tsx"
import { FileUpload } from "./components/file-upload/FileUpload.tsx"
import { FilterBuilder } from "./components/filter-builder/FilterBuilder.tsx"
import { FormSection } from "./components/form-section/FormSection.tsx"
import { HumanHandoff } from "./components/human-handoff/HumanHandoff.tsx"
import { InputGroup } from "./components/input-group/InputGroup.tsx"
import { KeyValueDisplay } from "./components/key-value-display/KeyValueDisplay.tsx"
import { LoadingState } from "./components/loading-state/LoadingState.tsx"
import { MetricCard } from "./components/metric-card/MetricCard.tsx"
import { MultiSelect } from "./components/multi-select/MultiSelect.tsx"
import { NumberInput } from "./components/number-input/NumberInput.tsx"
import { PageHeader } from "./components/page-header/PageHeader.tsx"
import { PageStatusIndicator } from "./components/page-status-indicator/PageStatusIndicator.tsx"
import { Pagination } from "./components/pagination/Pagination.tsx"
import { Panel } from "./components/panel/Panel.tsx"
import { Popover } from "./components/popover/Popover.tsx"
import { ResizablePanels } from "./components/resizable-panels/ResizablePanels.tsx"
import { ResponsiveContainer } from "./components/responsive-container/ResponsiveContainer.tsx"
import { SearchField } from "./components/search-field/SearchField.tsx"
import { SidebarNavigation } from "./components/sidebar-navigation/SidebarNavigation.tsx"
import { SortControl } from "./components/sort-control/SortControl.tsx"
import { SplitView } from "./components/split-view/SplitView.tsx"
import { Statistic } from "./components/statistic/Statistic.tsx"
import { StatusIndicator } from "./components/status-indicator/StatusIndicator.tsx"
import { Stepper } from "./components/stepper/Stepper.tsx"
import { TableToolbar } from "./components/table-toolbar/TableToolbar.tsx"
import { Timeline } from "./components/timeline/Timeline.tsx"
import { Toast } from "./components/toast/Toast.tsx"
import { ToolActivity } from "./components/tool-activity/ToolActivity.tsx"

function markup(element: ReactNode): string {
  return renderToStaticMarkup(element)
}

export function runCatalogChecks(assert: (condition: boolean, message: string) => void): void {
  assert(daysInMonth(2024, 2) === 29, "february 2024 has 29 days")
  assert(markup(createElement(InputGroup, { legend: "Pair", children: "A" })).includes("<fieldset"), "input group")
  assert(markup(createElement(SearchField, { label: "Find", value: "a", onChange: () => undefined, results: "Hit" })).includes('type="search"'), "search field")
  assert(markup(createElement(SearchField, { label: "Find", id: "q", placeholder: "Search", value: "", onChange: () => undefined })).includes('id="q"') && markup(createElement(SearchField, { label: "Find", id: "q", placeholder: "Search", value: "", onChange: () => undefined })).includes('placeholder="Search"'), "search placeholder and id")
  assert(markup(createElement(DatePicker, { year: 2024, month: 2, label: "Date", onChange: () => undefined })).includes('role="grid"'), "date grid")
  assert(markup(createElement(NumberInput, { label: "Qty", value: "2", onChange: () => undefined })).includes('inputMode="decimal"'), "number input")
  assert(markup(createElement(CurrencyInput, { label: "Pay", amount: "10", currency: "IRR", onAmountChange: () => undefined })).includes(">IRR<"), "currency code shows")
  assert(markup(createElement(CurrencyInput, { label: "Pay", amount: "10", currency: "IRR", showCode: false, onAmountChange: () => undefined })).includes('data-currency="IRR"') && !markup(createElement(CurrencyInput, { label: "Pay", amount: "10", currency: "IRR", showCode: false, onAmountChange: () => undefined })).includes(">IRR<"), "currency code can hide")
  assert(markup(createElement(FileUpload, { label: "File", onFiles: () => undefined })).includes('type="file"'), "file upload")
  assert(markup(createElement(MultiSelect, { label: "Tags", options: [{ value: "a", label: "Alpha" }], value: ["a"], onChange: () => undefined })).includes('type="checkbox"'), "multi select")
  assert(markup(createElement(FormSection, { legend: "Step", step: "1", children: "Fields" })).includes("Fields"), "form section")
  assert(markup(createElement(Breadcrumbs, { label: "Trail", items: [{ href: "/", label: "Home", current: true }] })).includes('aria-current="page"'), "breadcrumbs")
  const crumb = markup(createElement(Breadcrumbs, { label: "Trail", items: [{ label: "Here" }, { href: " ", label: "Blank" }, { href: "/a", label: "Away" }] }))
  assert(crumb.includes('href="/a"') && !crumb.includes('href=""') && (crumb.match(/<a /g) ?? []).length === 1, "breadcrumb without a fake href")
  assert(markup(createElement(Pagination, { label: "Pages", page: 1, pageCount: 2, onPageChange: () => undefined })).includes(">1<"), "pagination digits")
  assert(markup(createElement(Pagination, { label: "Pages", page: 1, pageCount: 1, onPageChange: () => undefined, formatPage: () => "۱" })).includes("۱"), "pagination caller digits")
  assert(markup(createElement(DropdownMenu, { label: "More", items: [{ id: "a", label: "Edit", onSelect: () => undefined }] })).includes('aria-haspopup="menu"'), "dropdown")
  assert(markup(createElement(SidebarNavigation, { label: "Side", items: [{ href: "/a", label: "A" }] })).includes("<nav"), "sidebar")
  assert(markup(createElement(CommandMenu, { label: "Commands", items: [{ id: "a", label: "Open", onSelect: () => undefined }] })).includes('role="combobox"'), "command menu")
  assert(markup(createElement(Stepper, { label: "Steps", steps: [{ id: "a", label: "One", state: "current" }] })).includes('aria-current="step"'), "stepper")
  assert(markup(createElement(Alert, { immediate: true, children: "Stop" })).includes('role="alert"'), "alert")
  assert(markup(createElement(Toast, { dismissLabel: "Close", onDismiss: () => undefined, children: "Saved" })).includes(">Close<"), "toast")
  assert(!markup(createElement(Toast, { children: "Saved" })).includes("<button"), "toast dismiss is optional")
  assert(markup(createElement(Dialog, { open: true, title: "Edit", onDismiss: () => undefined, children: "Body" })).includes('role="dialog"'), "dialog")
  assert(markup(createElement(Dialog, { open: false, title: "Edit", onDismiss: () => undefined, children: "Body" })) === "", "closed dialog")
  assert(markup(createElement(AlertDialog, { open: true, title: "Delete", confirmLabel: "Yes", dismissLabel: "No", onConfirm: () => undefined, onDismiss: () => undefined, children: "Sure" })).includes('role="alertdialog"'), "alert dialog")
  assert(markup(createElement(Drawer, { open: true, title: "Info", onDismiss: () => undefined, children: "Body" })).includes('data-edge="inline-start"'), "drawer")
  assert(markup(createElement(Popover, { label: "Help", children: "Tip" })).includes('aria-expanded="false"'), "popover")
  assert(markup(createElement(Popover, { label: createElement("span", null, "Bell"), accessibleName: "Alerts", children: "Tip" })).includes(">Bell<"), "popover node trigger")
  assert(markup(createElement(ContextMenu, { label: "Item", items: [{ id: "a", label: "Copy", onSelect: () => undefined }], children: createElement("span", null, "Target") })).includes("Target"), "context target")
  assert(markup(createElement(EmptyState, { title: "None" })).includes("None"), "empty")
  assert(markup(createElement(ErrorState, { kind: "network", children: "Offline" })).includes('data-kind="network"'), "error state")
  assert(markup(createElement(LoadingState, { label: "Wait" })).includes('role="status"'), "loading state")
  assert(markup(DataTable({ label: "People", columns: [{ id: "n", header: "Name", cell: (row) => row.name }], rows: [{ id: "1", name: "Ada" }] })).includes("Ada") && !markup(DataTable({ label: "People", columns: [{ id: "n", header: "Name", cell: (row) => row.name }], rows: [{ id: "1", name: "Ada" }] })).includes("tabindex"), "data table stays non-interactive")
  const clicked = markup(DataTable({ label: "People", columns: [{ id: "n", header: "Name", cell: (row) => row.name }], rows: [{ id: "1", name: "Ada" }, { id: "2", name: "Bea" }], onRowClick: () => undefined, rowInteractive: (row) => row.id === "1" }))
  assert(clicked.includes('tabindex="0"') && clicked.includes('data-interactive="false"'), "data table row click and a quiet row")
  assert(markup(createElement(DataGrid, { label: "Cells", columns: ["A"], rows: [["1"]] })).includes('role="grid"'), "data grid")
  assert(markup(createElement(TableToolbar, { label: "Tools", actions: "Go" })).includes('role="toolbar"'), "toolbar")
  assert(markup(createElement(FilterBuilder, { label: "Filters", fields: ["name"], operators: ["is"], conditions: [{ id: "1", field: "name", operator: "is", value: "a" }], onChange: () => undefined })).includes("name"), "filter")
  assert(markup(createElement(ColumnVisibilityControl, { label: "Columns", columns: [{ id: "n", label: "Name", visible: true }], onChange: () => undefined })).includes("Name"), "columns")
  assert(markup(createElement(SortControl, { label: "Sort name", field: "name", direction: "asc", onChange: () => undefined })).includes('data-direction="asc"'), "sort")
  assert(markup(createElement(BulkActionBar, { count: 2, summary: "2", clearLabel: "Clear", onClear: () => undefined })).includes('data-count="2"'), "bulk")
  assert(markup(createElement(StatusIndicator, { label: "Open", tone: "info" })).includes('data-tone="info"'), "status")
  assert(markup(createElement(MetricCard, { label: "Sales", value: "10" })).includes("10"), "metric")
  assert(markup(createElement(MetricCard, { label: "Sales", value: "10", icon: "★" })).includes('aria-hidden="true"'), "metric icon")
  assert(markup(createElement(Statistic, { label: "Sales", value: "10", delta: "+1" })).includes("+1"), "statistic")
  assert(markup(createElement(Timeline, { label: "History", items: [{ id: "1", title: "Start" }] })).includes("Start"), "timeline")
  assert(markup(createElement(ActivityFeed, { label: "Feed", items: [{ id: "1", text: "Joined" }] })).includes("Joined"), "feed")
  assert(markup(createElement(KeyValueDisplay, { label: "Facts", pairs: [{ label: "City", value: "Tehran" }] })).includes("<dd>"), "pairs")
  assert(markup(createElement(ChartContainer, { label: "Sales", series: [{ id: "s", label: "A", points: [{ x: "1", y: "2" }] }] })).includes(">Series<"), "chart table")
  assert(markup(createElement(ChartContainer, { label: "Sales", series: [], table: createElement("table", null, "فروش") })).includes("فروش") && !markup(createElement(ChartContainer, { label: "Sales", series: [], table: createElement("table", null, "فروش") })).includes(">Series<"), "chart table content")
  assert(markup(createElement(Card, { title: "One", children: "Body" })).includes("<article"), "card")
  assert(markup(createElement(Panel, { label: "Region", children: "Body" })).includes('aria-label="Region"'), "panel")
  assert(markup(createElement(PageHeader, { title: "Home" })).includes("<h1"), "page header")
  assert(markup(createElement(PageHeader, { title: "Home", subtitle: "Today" })).includes("<h1>Home</h1>") && markup(createElement(PageHeader, { title: "Home", subtitle: "Today" })).includes("Today"), "page subtitle")
  assert(markup(createElement(ContentContainer, { children: "Main" })).includes("Main"), "content")
  assert(markup(createElement(SplitView, { primary: "A", secondary: "B" })).includes("B"), "split")
  assert(markup(createElement(ResizablePanels, { primary: "A", secondary: "B", ratio: 0.5, label: "Resize", onRatioChange: () => undefined })).includes('role="separator"'), "resize")
  assert(markup(createElement(CollapsibleSection, { title: "More", open: true, onOpenChange: () => undefined, children: "Inside" })).includes('aria-expanded="true"'), "collapse")
  assert(markup(createElement(ResponsiveContainer, { mode: "compact", children: "Fit" })).includes('data-mode="compact"'), "responsive")
  assert(markup(createElement(AgentStatus, { name: "Ava", status: "idle" })).includes("Ava"), "agent status")
  assert(markup(createElement(AgentActivity, { text: "Reading" })).includes('data-lifecycle="activity"'), "agent activity")
  assert(markup(createElement(ExecutionProgress, { label: "Running", value: 1, max: 4 })).includes('role="progressbar"'), "execution progress")
  assert(markup(createElement(ExecutionTimeline, { label: "Run", events: [{ id: "1", label: "Started" }] })).includes("Started"), "execution timeline")
  assert(markup(createElement(AgentMessage, { author: "Ava", text: "Hello", onVoice: () => undefined })).includes("Play"), "agent message")
  assert(markup(createElement(AgentProposal, { summary: "Create" })).includes('data-lifecycle="proposed"'), "proposal")
  assert(markup(createElement(ApprovalRequest, { summary: "Pay", approveLabel: "Approve", dismissLabel: "Close", onApprove: () => undefined, onDismiss: () => undefined })).includes(">Approve<"), "approval")
  assert(markup(createElement(ExecutionResult, { children: "Done" })).includes('data-lifecycle="completed"'), "result")
  assert(markup(createElement(ExecutionError, { children: "Failed", recovery: "Retry" })).includes('data-lifecycle="failed"'), "execution error")
  assert(markup(createElement(ToolActivity, { name: "lookup" })).includes('data-tool="lookup"'), "tool")
  assert(markup(createElement(HumanHandoff, { label: "Reason", submitLabel: "Send", onRequest: () => undefined })).includes('data-lifecycle="handoff"'), "handoff")
  assert(markup(createElement(CancellationControl, { label: "Stop", enabled: true, onCancel: () => undefined })).includes('data-enabled="true"'), "cancel")
  assert(markup(createElement(PageStatusIndicator, { status: "draft", label: "Draft" })).includes('data-status="draft"'), "page status")
}

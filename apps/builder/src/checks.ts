import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { BlockInspector } from "./block-inspector/BlockInspector.tsx"
import { BlockNavigator } from "./block-navigator/BlockNavigator.tsx"
import { BlockPlaceholder } from "./block-placeholder/BlockPlaceholder.tsx"
import { CanvasOverlay } from "./canvas-overlay/CanvasOverlay.tsx"
import { DragHandle } from "./drag-handle/DragHandle.tsx"
import { EditorToolbar } from "./editor-toolbar/EditorToolbar.tsx"
import { SelectionOutline } from "./selection-outline/SelectionOutline.tsx"
import { ViewportSwitcher } from "./viewport-switcher/ViewportSwitcher.tsx"

function markup(element: ReturnType<typeof createElement>): string {
  return renderToStaticMarkup(element)
}

export function runChecks(): void {
  const failures: string[] = []
  const assert = (condition: boolean, message: string) => {
    if (!condition) failures.push(message)
  }
  assert(markup(createElement(EditorToolbar, { label: "Edit", children: "Bold" })).includes('role="toolbar"'), "toolbar")
  assert(
    markup(createElement(BlockNavigator, { label: "Blocks", items: [{ id: "a", label: "Hero", depth: 0 }], value: "a", onValueChange: () => undefined })).includes('data-selected="true"'),
    "navigator",
  )
  assert(markup(createElement(BlockInspector, { label: "Inspector", children: "Title" })).includes("Title"), "inspector")
  assert(
    markup(createElement(ViewportSwitcher, { label: "View", choices: [{ id: "page", label: "Page" }], value: "page", onValueChange: () => undefined })).includes('aria-checked="true"'),
    "viewport",
  )
  assert(markup(createElement(CanvasOverlay, { children: "Chrome" })).includes("Chrome"), "overlay")
  assert(markup(createElement(SelectionOutline, { selected: true, children: "Block" })).includes('data-selected="true"'), "outline")
  assert(markup(createElement(DragHandle, { label: "Move", onDragStart: () => undefined })).includes('data-icon="grip"'), "drag")
  assert(markup(createElement(BlockPlaceholder, { label: "Drop" })).includes('data-empty="true"'), "placeholder")
  if (failures.length > 0) throw new Error(failures.join("\n"))
}

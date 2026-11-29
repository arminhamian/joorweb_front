import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { Avatar } from "./components/avatar/Avatar.tsx"
import { Badge } from "./components/badge/Badge.tsx"
import { Button } from "./components/button/Button.tsx"
import { Checkbox } from "./components/checkbox/Checkbox.tsx"
import { Combobox } from "./components/combobox/Combobox.tsx"
import { IconButton } from "./components/icon-button/IconButton.tsx"
import { Label } from "./components/label/Label.tsx"
import { NavigationMenu } from "./components/navigation-menu/NavigationMenu.tsx"
import { ProgressIndicator } from "./components/progress-indicator/ProgressIndicator.tsx"
import { Radio } from "./components/radio/Radio.tsx"
import { SectionHeader } from "./components/section-header/SectionHeader.tsx"
import { Select } from "./components/select/Select.tsx"
import { Separator } from "./components/separator/Separator.tsx"
import { Skeleton } from "./components/skeleton/Skeleton.tsx"
import { Switch } from "./components/switch/Switch.tsx"
import { Tabs } from "./components/tabs/Tabs.tsx"
import { Textarea } from "./components/textarea/Textarea.tsx"
import { TextInput } from "./components/text-input/TextInput.tsx"
import { Tooltip } from "./components/tooltip/Tooltip.tsx"

function assert(condition: boolean, message: string): void {
  if (!condition) throw new Error(message)
}

export function runChecks(): void {
  const button = renderToStaticMarkup(createElement(Button, { weight: "primary", children: "Save" }))
  assert(button.startsWith("<button"), "button is not an anchor")
  assert(!button.includes("href="), "button has no href")
  assert(button.includes('class="jw-button"'), "button class")
  assert(button.includes('type="button"'), "button type")
  assert(button.includes('data-weight="primary"'), "button weight")
  assert(button.includes(">Save<"), "button name")
  assert(!button.includes("disabled"), "resting button is enabled")

  const loadingButton = renderToStaticMarkup(
    createElement(Button, { weight: "secondary", intent: "destructive", loading: true, children: "Wait" }),
  )
  assert(loadingButton.includes('aria-busy="true"'), "button loading")
  assert(loadingButton.includes('data-intent="destructive"'), "button intent")
  assert(loadingButton.includes('data-weight="secondary"'), "secondary weight")
  assert(!loadingButton.includes("disabled"), "loading button stays enabled")

  const iconButton = renderToStaticMarkup(
    createElement(IconButton, { weight: "tertiary", accessibleName: "Close", icon: "x" }),
  )
  assert(iconButton.includes('aria-label="Close"'), "icon button name")
  assert(iconButton.includes('data-icon="x"'), "icon name")
  assert(iconButton.includes('aria-hidden="true"'), "icon hidden")
  assert(iconButton.includes('type="button"'), "icon button type")

  const iconGraphic = renderToStaticMarkup(
    createElement(IconButton, { weight: "tertiary", accessibleName: "Menu", icon: "menu", children: "☰" }),
  )
  assert(iconGraphic.includes(">☰<"), "icon button shows the caller graphic")
  assert(iconGraphic.includes('aria-label="Menu"'), "graphic is not the name")

  const iconLoading = renderToStaticMarkup(
    createElement(IconButton, { weight: "primary", accessibleName: "Close", icon: "x", loading: true }),
  )
  assert(iconLoading.includes('role="status"'), "spinner while loading")
  assert(!iconLoading.includes("data-icon"), "loading replaces the icon")

  const input = renderToStaticMarkup(
    createElement(TextInput, {
      label: "Name",
      value: "Ada",
      onChange: () => undefined,
      help: "Shown name",
      validationMessage: "Required",
      operationMessage: "Network",
      readOnly: true,
      loading: true,
    }),
  )
  assert(input.includes('type="text"'), "text type")
  assert(input.includes('dir="auto"'), "text direction")
  assert(input.includes('aria-invalid="true"'), "validation state")
  assert(input.includes("readonly"), "read only")
  assert(input.includes('aria-busy="true"'), "text loading")
  assert(input.includes(">Name<"), "text label")
  assert(input.includes("Required"), "validation text")
  assert(input.includes('data-message="operation"'), "operation text")

  const operationOnly = renderToStaticMarkup(
    createElement(TextInput, { label: "Name", value: "", onChange: () => undefined, operationMessage: "Later" }),
  )
  assert(!operationOnly.includes("aria-invalid"), "operation is not invalid")

  const tel = renderToStaticMarkup(
    createElement(TextInput, { id: "phone", label: "Phone", type: "tel", value: "", onChange: () => undefined }),
  )
  assert(tel.includes('type="tel"'), "tel type")
  assert(tel.includes('id="phone"'), "caller id")
  assert(tel.includes('for="phone"'), "label connection")
  assert(tel.includes('class="jw-label"'), "shared label")
  assert(!tel.includes("pattern="), "no phone pattern")

  const off = renderToStaticMarkup(
    createElement(Switch, { label: "Alerts", checked: false, onCheckedChange: () => undefined }),
  )
  assert(off.includes('role="switch"'), "switch role")
  assert(off.includes('aria-checked="false"'), "switch off")
  assert(off.includes('type="button"'), "switch keyboard control")
  assert(off.includes(">Alerts<"), "switch label")
  assert(!off.includes('type="checkbox"'), "switch is not a checkbox")

  const on = renderToStaticMarkup(
    createElement(Switch, { label: "Alerts", checked: true, loading: true, onCheckedChange: () => undefined }),
  )
  assert(on.includes('aria-checked="true"'), "switch on")
  assert(on.includes('aria-busy="true"'), "switch loading")

  const tabs = renderToStaticMarkup(
    createElement(Tabs, {
      label: "Sections",
      value: "a",
      onValueChange: () => undefined,
      tabs: [
        { id: "a", label: "One", panel: "Panel one" },
        { id: "b", label: "Two", panel: "Panel two", disabled: true },
      ],
    }),
  )
  assert(tabs.includes('role="tablist"'), "tablist")
  assert(tabs.includes('aria-label="Sections"'), "tabs name")
  assert(tabs.includes('role="tab"'), "tab")
  assert(tabs.includes('aria-selected="true"'), "selected tab")
  assert(tabs.includes('aria-selected="false"'), "unselected tab")
  assert(tabs.includes("Panel one"), "selected panel")
  assert(!tabs.includes("Panel two"), "unselected panel stays out")
  assert(tabs.includes("disabled"), "disabled tab")
  assert(tabs.includes('type="button"'), "tabs are buttons")
  assert(tabs.includes("hidden"), "unselected panel hidden")
  const controls = [...tabs.matchAll(/aria-controls="([^"]+)"/g)].map((match) => match[1])
  assert(controls.length === 2 && controls.every((id) => tabs.includes(`id="${id}"`)), "tab controls its panel")
  void selectionIsTyped

  const nav = renderToStaticMarkup(
    createElement(NavigationMenu, {
      label: "Primary",
      items: [
        { href: "/home", label: "Home", current: true },
        { href: "/away", label: "Away", disabled: true },
      ],
    }),
  )
  assert(nav.includes("<nav"), "navigation landmark")
  assert(nav.includes('aria-label="Primary"'), "navigation name")
  assert(nav.includes('aria-current="page"'), "current location")
  assert(nav.includes(">Home<"), "current text")
  assert(nav.includes('href="/home"'), "link")
  assert(nav.includes('aria-disabled="true"'), "disabled item")
  assert(!nav.includes('href="/away"'), "disabled item does not navigate")
  assert(!nav.includes("data-open"), "closed menu has no open state")

  const navOpen = renderToStaticMarkup(
    createElement(NavigationMenu, {
      label: "Primary",
      open: true,
      items: [{ href: "/home", label: "Home", onClick: () => undefined }],
    }),
  )
  assert(navOpen.includes('data-open="true"'), "open menu state")

  const progress = renderToStaticMarkup(createElement(ProgressIndicator, { label: "Saving the draft" }))
  assert(progress.includes('role="status"'), "progress role")
  assert(progress.includes("Saving the draft"), "progress text")
  assert(!progress.includes("aria-valuenow"), "no percentage")
  assert(!progress.includes("progressbar"), "no invented meter")

  const header = renderToStaticMarkup(
    createElement(SectionHeader, {
      title: "Details",
      level: 2,
      actions: createElement("button", { type: "button" }, "Edit"),
    }),
  )
  assert(header.includes("<h2"), "heading order")
  assert(header.includes("Details"), "section title")
  assert(header.includes(">Edit<"), "caller action")

  const composed = renderToStaticMarkup(
    createElement(SectionHeader, { title: createElement("span", null, "Grad"), level: 2 }),
  )
  assert(composed.includes("<h2><span>Grad</span></h2>"), "title composition")
  assert(!composed.includes('class="grad"'), "no page class on the title")

  const area = renderToStaticMarkup(
    createElement(Textarea, {
      label: "Notes",
      value: "Long",
      onChange: () => undefined,
      readOnly: true,
      validationMessage: "Too long",
    }),
  )
  assert(area.includes("<textarea"), "textarea")
  assert(!area.includes("<input"), "textarea is not one line")
  assert(area.includes('dir="auto"'), "textarea direction")
  assert(area.includes('aria-invalid="true"'), "textarea validation")

  const box = renderToStaticMarkup(
    createElement(Checkbox, {
      label: "Accept",
      checked: true,
      onCheckedChange: () => undefined,
      validationMessage: "Required",
      operationMessage: "Save failed",
    }),
  )
  assert(box.includes('type="checkbox"'), "checkbox")
  assert(!box.includes('role="switch"'), "checkbox is not a switch")
  assert(box.includes("checked"), "checkbox choice")
  assert(box.includes('aria-invalid="true"'), "checkbox validation")
  assert(box.includes("Save failed"), "checkbox operation")

  const radio = renderToStaticMarkup(
    createElement(Radio, { label: "Daily", name: "plan", value: "day", checked: true, onCheckedChange: () => undefined }),
  )
  assert(radio.includes('type="radio"'), "radio")
  assert(radio.includes('name="plan"'), "radio group")
  assert(radio.includes(">Daily<"), "radio name")

  const select = renderToStaticMarkup(
    createElement(Select, {
      label: "City",
      value: "thr",
      onChange: () => undefined,
      options: [
        { value: "thr", label: "Tehran" },
        { value: "isf", label: "Isfahan" },
      ],
      operationMessage: "Could not load",
    }),
  )
  assert(select.includes("<select"), "select")
  assert(select.includes(">Tehran<"), "select option text")
  assert(!select.includes("aria-invalid"), "select operation is not invalid")
  assert(!select.includes('type="search"'), "select has no search")

  const combo = renderToStaticMarkup(
    createElement(Combobox, {
      label: "City",
      value: "thr",
      onChange: () => undefined,
      options: [
        { value: "thr", label: "Tehran" },
        { value: "isf", label: "Isfahan" },
      ],
    }),
  )
  const inputAt = combo.indexOf('role="combobox"')
  const optionAt = combo.indexOf('role="option"')
  assert(inputAt >= 0 && optionAt > inputAt, "combobox input is first")
  assert(combo.includes('aria-selected="true"'), "combobox selection")
  assert(combo.includes(">Tehran<"), "combobox option text")
  assert(combo.includes('aria-expanded="true"'), "combobox list")
  assert(combo.includes('type="button"'), "combobox options are buttons")

  const label = renderToStaticMarkup(createElement(Label, { htmlFor: "city", children: "City" }))
  assert(label.includes('for="city"'), "label association")
  assert(label.includes(">City<"), "label text")
  assert(!label.includes("<input"), "label does not own the control")

  const rule = renderToStaticMarkup(createElement(Separator))
  assert(rule.includes("<hr"), "separator")

  const avatar = renderToStaticMarkup(createElement(Avatar, { name: "Ada", imageSrc: "/ada.png" }))
  assert(avatar.includes(">Ada<"), "avatar name")
  assert(avatar.includes('alt=""'), "avatar image is not the only cue")
  assert(avatar.includes('src="/ada.png"'), "avatar image")

  const badge = renderToStaticMarkup(createElement(Badge, { children: "3" }))
  assert(badge.includes(">3<"), "badge text")
  assert(!badge.includes("<button"), "badge has no action")

  const skeleton = renderToStaticMarkup(createElement(Skeleton))
  assert(skeleton.includes('aria-busy="true"'), "skeleton loading")
  assert(skeleton.includes('aria-hidden="true"'), "skeleton invents no words")
  assert(!skeleton.includes("success"), "skeleton is not success")

  const tip = renderToStaticMarkup(
    createElement(Tooltip, {
      text: "Closes the panel",
      children: createElement("button", { type: "button", "aria-label": "Close" }, "x"),
    }),
  )
  assert(tip.includes('role="tooltip"'), "tooltip")
  assert(tip.includes("Closes the panel"), "tooltip text is in the document")
  assert(tip.includes('aria-label="Close"'), "control keeps its name")
  assert(tip.includes("aria-describedby="), "tooltip describes")
  assert(!tip.includes('aria-label="Closes the panel"'), "tooltip is not the name")

  const named = renderToStaticMarkup(
    createElement(Tooltip, {
      text: "Closes the panel",
      children: createElement(IconButton, { weight: "tertiary", accessibleName: "Close", icon: "x" }),
    }),
  )
  assert(named.includes('aria-label="Close"'), "icon button keeps its name beside a tooltip")
  assert(named.includes("aria-describedby="), "tooltip describes the icon button")
  assert(!named.includes('aria-label="Closes the panel"'), "tooltip does not replace the icon button name")
}

function selectionIsTyped() {
  const tabs = [
    { id: "a" as const, label: "One", panel: "Panel one" },
    { id: "b" as const, label: "Two", panel: "Panel two" },
  ]
  Tabs({
    label: "Sections",
    value: "a",
    onValueChange: (id) => {
      const chosen: "a" | "b" = id
      void chosen
    },
    tabs,
  })
}

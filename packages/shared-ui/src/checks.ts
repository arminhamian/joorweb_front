import { runCatalogChecks } from "./checks-catalog.ts"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { Avatar } from "./components/avatar/Avatar.tsx"
import { Badge } from "./components/badge/Badge.tsx"
import { Button } from "./components/button/Button.tsx"
import { Checkbox } from "./components/checkbox/Checkbox.tsx"
import { FormField } from "./components/form-field/FormField.tsx"
import { PasswordInput } from "./components/password-input/PasswordInput.tsx"
import { ValidationMessage } from "./components/validation-message/ValidationMessage.tsx"
import { Combobox } from "./components/combobox/Combobox.tsx"
import { IconButton } from "./components/icon-button/IconButton.tsx"
import { Label } from "./components/label/Label.tsx"
import { NavigationMenu } from "./components/navigation-menu/NavigationMenu.tsx"
import { SidebarNavigation } from "./components/sidebar-navigation/SidebarNavigation.tsx"
import { ProgressIndicator } from "./components/progress-indicator/ProgressIndicator.tsx"
import { Radio } from "./components/radio/Radio.tsx"
import { SectionHeader } from "./components/section-header/SectionHeader.tsx"
import { Select } from "./components/select/Select.tsx"
import { Separator } from "./components/separator/Separator.tsx"
import { Skeleton } from "./components/skeleton/Skeleton.tsx"
import { Spinner } from "./components/spinner/Spinner.tsx"
import { Switch } from "./components/switch/Switch.tsx"
import { nextEnabledTab, Tabs } from "./components/tabs/Tabs.tsx"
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
  assert(!button.includes("style="), "button has no inline style")

  const pageButton = renderToStaticMarkup(
    createElement(Button, { weight: "primary", className: "panel-submit", children: "Go" }),
  )
  assert(pageButton.includes('class="jw-button panel-submit"'), "button page class")

  const spinner = renderToStaticMarkup(createElement(Spinner, { accessibleName: "Saving", className: "wait" }))
  assert(spinner.includes('class="jw-spinner wait"'), "spinner page class")
  assert(spinner.includes('role="status"'), "spinner status")
  assert(spinner.includes('aria-label="Saving"'), "spinner name")
  assert(!spinner.includes("style="), "spinner has no inline style")

  const loadingButton = renderToStaticMarkup(
    createElement(Button, { weight: "secondary", intent: "destructive", loading: true, children: "Wait" }),
  )
  assert(loadingButton.includes('aria-busy="true"'), "button loading")
  assert(loadingButton.includes('data-intent="destructive"'), "button intent")
  assert(loadingButton.includes('data-weight="secondary"'), "secondary weight")
  assert(!loadingButton.includes("disabled"), "loading button stays enabled")

  const submitButton = renderToStaticMarkup(
    createElement(Button, { weight: "primary", type: "submit", onClick: () => undefined, children: "Send" }),
  )
  assert(submitButton.includes('type="submit"'), "submit still submits")
  const resetButton = renderToStaticMarkup(createElement(Button, { weight: "secondary", type: "reset", children: "Clear" }))
  assert(resetButton.includes('type="reset"'), "reset type")
  const disabledButton = renderToStaticMarkup(createElement(Button, { weight: "primary", disabled: true, children: "No" }))
  assert(disabledButton.includes("disabled"), "disabled stays")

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

  const iconDescribed = renderToStaticMarkup(
    createElement(IconButton, {
      weight: "tertiary",
      accessibleName: "Dark",
      icon: "moon",
      title: "Night",
      tooltip: "Night mode",
    }),
  )
  assert(iconDescribed.includes('aria-label="Dark"'), "title does not replace the name")
  assert(iconDescribed.includes('title="Night"'), "icon title")
  assert(iconDescribed.includes('role="tooltip"'), "icon tooltip")
  assert(!iconDescribed.includes('aria-label="Night mode"'), "tooltip is not the name")

  const input = renderToStaticMarkup(
    createElement(TextInput, {
      value: "Ada",
      onChange: () => undefined,
      readOnly: true,
      error: true,
      className: "field",
    }),
  )
  assert(input.includes('type="text"'), "text type")
  assert(input.includes('value="Ada"'), "controlled value")
  assert(input.includes("readOnly"), "read only")
  assert(input.includes('data-error="true"'), "error hook")
  assert(input.includes('data-size="md"'), "size hook")
  assert(input.includes('class="field"'), "page class")
  assert(!input.includes("<label"), "text input has no label")
  assert(!input.includes("style="), "text input has no inline style")

  const plain = renderToStaticMarkup(createElement(TextInput, { defaultValue: "Later" }))
  assert(plain.includes('value="Later"'), "uncontrolled default")
  assert(!plain.includes("aria-invalid"), "no implied invalid state")

  const tel = renderToStaticMarkup(
    createElement(TextInput, { id: "phone", type: "tel", value: "", onChange: () => undefined }),
  )
  assert(tel.includes('type="tel"'), "tel type")
  assert(tel.includes('id="phone"'), "caller id")
  assert(!tel.includes("pattern="), "no phone pattern")

  const off = renderToStaticMarkup(
    createElement(Switch, { label: "Alerts", checked: false, className: "plan", onCheckedChange: () => undefined }),
  )
  assert(off.includes('role="switch"'), "switch role")
  assert(off.includes('aria-checked="false"'), "switch off")
  assert(off.includes('type="button"'), "switch keyboard control")
  assert(off.includes(">Alerts<"), "switch label")
  assert(off.includes('class="jw-switch plan"'), "switch page class")
  assert(off.includes('data-checked="false"'), "switch checked hook")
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

  const tabsOutside = renderToStaticMarkup(
    createElement(Tabs, {
      label: "Sections",
      value: "a",
      onValueChange: () => undefined,
      tabs: [
        { id: "a", label: "One" },
        { id: "b", label: "Two" },
      ],
    }),
  )
  assert(tabsOutside.includes('role="tab"'), "tabs without a panel stay tabs")
  assert(!tabsOutside.includes('role="tabpanel"'), "page body stays outside tabs")
  assert(!tabsOutside.includes("aria-controls"), "a tab without a panel does not point at one")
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
  assert(navOpen.includes("<a"), "href item stays a link")
  assert(navOpen.includes('href="/home"'), "href item keeps its destination")

  const navTitle = renderToStaticMarkup(
    createElement(NavigationMenu, {
      label: "Primary",
      items: [{ label: "Catalog", items: [{ label: "Attributes" }] }],
    }),
  )
  assert(!navTitle.includes("<a"), "title has no link")
  assert(!navTitle.includes("href="), "title invents no destination")
  assert(!navTitle.includes("<button"), "title is not a control")
  assert(navTitle.includes(">Catalog<"), "title text")
  assert(navTitle.includes(">Attributes<"), "nested title text")
  assert((navTitle.match(/<ul/g) ?? []).length === 2, "nested entries stay in the tree")

  const navAction = renderToStaticMarkup(
    createElement(NavigationMenu, {
      label: "Primary",
      items: [{ label: "Dashboard", current: true, onClick: () => undefined }],
    }),
  )
  assert(navAction.includes("<button"), "no-href action is a button")
  assert(navAction.includes('type="button"'), "no-href action is not a submit")
  assert(!navAction.includes("href="), "no-href action invents no destination")
  assert(navAction.includes('aria-current="page"'), "current action")

  const navBlank = renderToStaticMarkup(
    createElement(NavigationMenu, {
      label: "Primary",
      items: [{ href: "   ", label: "Blank" }],
    }),
  )
  assert(!navBlank.includes("<a"), "blank href is not a link")
  assert(!navBlank.includes("href="), "blank href invents no destination")
  assert(!navBlank.includes("<button"), "blank href is not a control")
  assert(navBlank.includes(">Blank<"), "blank href keeps its text")

  const navDisabledAction = renderToStaticMarkup(
    createElement(NavigationMenu, {
      label: "Primary",
      items: [{ label: "Away", disabled: true, onClick: () => undefined }],
    }),
  )
  assert(navDisabledAction.includes('aria-disabled="true"'), "disabled no-href item")
  assert(!navDisabledAction.includes("<button"), "disabled no-href item is not a control")
  assert(!navDisabledAction.includes("href="), "disabled no-href item invents no destination")
  assert(!nav.includes("aria-hidden"), "string label adds no icon or badge")
  assert(!nav.includes("role=\"tooltip\""), "string label adds no tooltip")

  const navParts = renderToStaticMarkup(
    createElement(NavigationMenu, {
      label: "Primary",
      classNames: { icon: "mark", label: "name", badge: "count", tooltip: "tip-wrap", tip: "tip" },
      items: [
        {
          href: "/orders",
          label: "Orders",
          icon: createElement("span", null, "★"),
          badge: createElement("span", null, "2"),
          tooltip: "Orders",
        },
        { label: "Catalog" },
        { label: "Open", onClick: () => undefined, icon: createElement("span", null, "⌂") },
        { label: "Away", disabled: true, onClick: () => undefined, badge: createElement("span", null, "4") },
      ],
    }),
  )
  assert(navParts.includes('href="/orders"'), "icon item with href stays a link")
  assert(navParts.includes(">Orders<"), "icon item keeps the text title")
  assert(navParts.includes(">★<"), "icon is rendered")
  assert(navParts.includes('class="mark"'), "icon class is the page class")
  assert(navParts.includes('aria-hidden="true"'), "icon is not the accessible name")
  assert(navParts.includes(">2<"), "badge is rendered")
  assert(navParts.includes('class="count"'), "badge class is the page class")
  assert(navParts.includes('class="name"'), "title class is the page class")
  assert(navParts.includes('role="tooltip"'), "tooltip stays in the document")
  assert(navParts.includes("aria-describedby="), "tooltip describes the entry")
  assert(!navParts.includes('aria-label="Orders"'), "tooltip does not replace the title name")
  assert(!navParts.includes("style="), "entry parts add no visual style")
  assert(navParts.includes(">Catalog<"), "title without icon stays text")
  assert(navParts.includes("<button"), "no-href action with an icon stays a button")
  assert(navParts.includes('type="button"'), "icon action is not a submit")
  assert(navParts.includes('aria-disabled="true"'), "disabled entry with a badge stays non-interactive")
  const catalogAt = navParts.indexOf(">Catalog<")
  const catalogSlice = navParts.slice(Math.max(0, catalogAt - 80), catalogAt)
  assert(!catalogSlice.includes("<button"), "title with no action is not a button")
  assert(!catalogSlice.includes("<a"), "title with no destination is not a link")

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
      value: "Long",
      onChange: () => undefined,
      readOnly: true,
      "aria-invalid": true,
      "aria-label": "Notes",
    }),
  )
  assert(area.includes("<textarea"), "textarea")
  assert(!area.includes("<input"), "textarea is not one line")
  assert(!area.includes("<label"), "textarea has no label")
  assert(area.includes('dir="auto"'), "textarea direction")
  assert(area.includes('aria-invalid="true"'), "textarea validation")

  const box = renderToStaticMarkup(
    createElement(Checkbox, {
      checked: true,
      onCheckedChange: () => undefined,
      "aria-invalid": true,
      "aria-label": "Accept",
      className: "choice",
    }),
  )
  assert(box.includes('type="checkbox"'), "checkbox")
  assert(box.includes('class="jw-checkbox choice"'), "checkbox page class")
  assert(box.includes('data-checked="true"'), "checkbox checked hook")
  assert(box.includes('data-invalid="true"'), "checkbox invalid hook")
  assert(!box.includes('role="switch"'), "checkbox is not a switch")
  assert(!box.includes("<label"), "checkbox has no label")
  assert(box.includes("checked"), "checkbox choice")
  assert(box.includes('aria-invalid="true"'), "checkbox validation")

  const radio = renderToStaticMarkup(
    createElement(Radio, {
      name: "plan",
      value: "day",
      checked: true,
      "aria-label": "Daily",
      onCheckedChange: () => undefined,
    }),
  )
  assert(radio.includes('type="radio"'), "radio")
  assert(radio.includes('name="plan"'), "radio group")
  assert(radio.includes('aria-label="Daily"'), "radio name")
  assert(!radio.includes("<label"), "radio has no label")

  const select = renderToStaticMarkup(
    createElement(Select, {
      value: "thr",
      onChange: () => undefined,
      "aria-label": "City",
      options: [
        { value: "thr", label: "Tehran" },
        { value: "isf", label: "Isfahan" },
      ],
    }),
  )
  assert(select.includes("<select"), "select")
  assert(select.includes(">Tehran<"), "select option text")
  assert(!select.includes("<label"), "select has no label")
  assert(!select.includes('type="search"'), "select has no search")

  const combo = renderToStaticMarkup(
    createElement(Combobox, {
      value: "thr",
      onChange: () => undefined,
      "aria-label": "City",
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

  const pageLabel = renderToStaticMarkup(createElement(Label, { htmlFor: "city", className: "lbl", children: "City" }))
  assert(pageLabel.includes('class="jw-label lbl"'), "label page class")

  const pageRule = renderToStaticMarkup(createElement(Separator, { className: "rule" }))
  assert(pageRule.includes('class="jw-separator rule"'), "separator page class")

  const pageBadge = renderToStaticMarkup(createElement(Badge, { className: "count", children: "3" }))
  assert(pageBadge.includes('class="jw-badge count"'), "badge page class")

  const pageSkeleton = renderToStaticMarkup(createElement(Skeleton, { className: "block" }))
  assert(pageSkeleton.includes('class="jw-skeleton block"'), "skeleton page class")

  const pageAvatar = renderToStaticMarkup(
    createElement(Avatar, { name: "Ada", imageSrc: "/ada.png", className: "who", classNames: { image: "pic", name: "nm" } }),
  )
  assert(pageAvatar.includes('class="jw-avatar who"'), "avatar page class")
  assert(pageAvatar.includes('data-has-image="true"'), "avatar image hook")
  assert(pageAvatar.includes('class="pic"'), "avatar image class")
  assert(pageAvatar.includes('class="nm"'), "avatar name class")

  const pageRadio = renderToStaticMarkup(
    createElement(Radio, {
      name: "plan",
      value: "day",
      checked: false,
      className: "opt",
      onCheckedChange: () => undefined,
    }),
  )
  assert(pageRadio.includes('class="jw-radio opt"'), "radio page class")
  assert(pageRadio.includes('data-checked="false"'), "radio checked hook")

  const pageArea = renderToStaticMarkup(
    createElement(Textarea, {
      value: "Long",
      onChange: () => undefined,
      className: "notes",
    }),
  )
  assert(pageArea.includes('class="jw-textarea notes"'), "textarea page class")

  const pageSelect = renderToStaticMarkup(
    createElement(Select, {
      value: "thr",
      onChange: () => undefined,
      className: "city",
      options: [{ value: "thr", label: "Tehran" }],
    }),
  )
  assert(pageSelect.includes('class="jw-select city"'), "select page class")

  const pageTabs = renderToStaticMarkup(
    createElement(Tabs, {
      label: "Sections",
      value: "a",
      className: "views",
      onValueChange: () => undefined,
      tabs: [{ id: "a", label: "One", panel: "Panel one" }],
    }),
  )
  assert(pageTabs.includes('class="jw-tabs views"'), "tabs page class")
  assert(pageTabs.includes('data-selected="true"'), "tab selected hook")

  const pageNav = renderToStaticMarkup(
    createElement(NavigationMenu, {
      label: "Primary",
      className: "site",
      items: [{ href: "/home", label: "Home", current: true }],
    }),
  )
  assert(pageNav.includes('class="jw-navigation-menu site"'), "navigation page class")
  assert(pageNav.includes('data-current="true"'), "navigation current hook")
  assert(pageNav.includes(">Home<"), "page class keeps the string label")
  assert(!pageNav.includes("aria-hidden"), "page class does not add an icon")

  const sidebar = renderToStaticMarkup(
    createElement(SidebarNavigation, {
      label: "Side",
      items: [
        { href: "/orders", label: "Orders" },
        { label: "Catalog" },
      ],
    }),
  )
  assert(sidebar.includes("<nav"), "sidebar still uses the menu")
  assert(sidebar.includes('href="/orders"'), "sidebar string label stays a link")
  assert(sidebar.includes(">Catalog<"), "sidebar title stays text")
  assert(!sidebar.includes('href=""'), "sidebar invents no destination")
  assert(!sidebar.includes("href=\"#\""), "sidebar invents no hash link")

  const pageProgress = renderToStaticMarkup(
    createElement(ProgressIndicator, { label: "Saving the draft", className: "wait" }),
  )
  assert(pageProgress.includes('class="jw-progress-indicator wait"'), "progress page class")

  const pageHeader = renderToStaticMarkup(
    createElement(SectionHeader, { title: "Details", level: 2, className: "block", classNames: { title: "ttl" } }),
  )
  assert(pageHeader.includes('class="jw-section-header block"'), "section header page class")
  assert(pageHeader.includes('class="ttl"'), "section header title class")

  const pageIcon = renderToStaticMarkup(
    createElement(IconButton, {
      weight: "primary",
      accessibleName: "Close",
      icon: "x",
      className: "close",
      classNames: { icon: "glyph" },
    }),
  )
  const secret = renderToStaticMarkup(
    createElement(PasswordInput, { className: "panel-input", value: "secret", onChange: () => undefined }),
  )
  assert(secret.includes('type="password"'), "password type")
  assert(secret.includes('data-visibility="hidden"'), "password stays hidden")
  assert(secret.includes('class="panel-input"'), "password page class")
  assert(!secret.includes("<button"), "hidden password has no reveal control")

  const revealed = renderToStaticMarkup(
    createElement(PasswordInput, {
      visibilityToggle: true,
      value: "secret",
      onChange: () => undefined,
      showName: "نمایش",
      hideName: "پنهان",
    }),
  )
  assert(revealed.includes('type="password"'), "toggle starts hidden")
  assert(revealed.includes('data-icon="eye"'), "proposed reveal glyph")
  assert(revealed.includes('aria-label="نمایش"'), "reveal name")

  const tabsRight = nextEnabledTab(
    [
      { id: "a" as const, label: "One", panel: "Panel one" },
      { id: "b" as const, label: "Two", panel: "Panel two", disabled: true },
      { id: "c" as const, label: "Three", panel: "Panel three" },
    ],
    "a",
    "ArrowRight",
    "ltr",
  )
  assert(tabsRight === "c", "arrow skips a disabled tab")
  const tabsHome = nextEnabledTab(
    [
      { id: "a" as const, label: "One", panel: "Panel one" },
      { id: "c" as const, label: "Three", panel: "Panel three" },
    ],
    "c",
    "Home",
    "ltr",
  )
  assert(tabsHome === "a", "home selects the first enabled tab")
  const tabsEnd = nextEnabledTab(
    [
      { id: "a" as const, label: "One", panel: "Panel one" },
      { id: "c" as const, label: "Three", panel: "Panel three" },
    ],
    "a",
    "End",
    "rtl",
  )
  assert(tabsEnd === "c", "end selects the last enabled tab")

  const meter = renderToStaticMarkup(
    createElement(ProgressIndicator, { label: "Halfway", value: 1, min: 0, max: 2, className: "meter" }),
  )
  assert(meter.includes('role="progressbar"'), "determinate progress")
  assert(meter.includes('aria-valuenow="1"'), "determinate value")
  assert(meter.includes('aria-valuemax="2"'), "determinate max")
  assert(meter.includes('data-determinate="true"'), "determinate hook")

  const message = renderToStaticMarkup(
    createElement(ValidationMessage, { state: "error", message: "Wrong", className: "err" }),
  )
  assert(message.includes('role="alert"'), "error message alerts")
  assert(message.includes('data-state="error"'), "error state hook")
  assert(message.includes('class="err"'), "message page class")
  const quiet = renderToStaticMarkup(createElement(ValidationMessage, { state: "error", message: "" }))
  assert(quiet === "", "empty message renders nothing")
  const saved = renderToStaticMarkup(createElement(ValidationMessage, { state: "success", message: "Saved" }))
  assert(saved.includes('role="status"'), "success message is a status")

  const field = renderToStaticMarkup(
    createElement(FormField, {
      className: "field",
      classNames: { label: "lbl" },
      label: "User",
      required: true,
      helperText: "Work email",
      control: createElement(TextInput, { id: "user", value: "", onChange: () => undefined }),
    }),
  )
  assert(field.includes('class="field"'), "field page class")
  assert(field.includes('class="lbl"'), "field label class")
  assert(field.includes('data-required="true"'), "required hook")
  assert(field.includes('for="user"'), "field names the control")
  assert(field.includes("Work email"), "field helper")
  assert(field.includes("aria-describedby="), "field describes the control")

  assert(pageIcon.includes('class="jw-icon-button close"'), "icon button page class")
  assert(pageIcon.includes('class="jw-icon glyph"'), "icon page class")
  assert(pageIcon.includes('data-loading') === false, "resting icon button has no loading hook")
  runCatalogChecks(assert)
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

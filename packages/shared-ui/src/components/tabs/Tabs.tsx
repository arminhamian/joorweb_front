import { useId, type KeyboardEvent, type ReactNode } from "react"
import { cx } from "../class-names.ts"

export interface TabItem<Id extends string = string> {
  id: Id
  label: string
  /** Omitted when the page renders that tab’s content outside this component. */
  panel?: ReactNode
  disabled?: boolean
}

export type TabsClassNames = {
  tablist?: string
  tab?: string
  panel?: string
}

export interface TabsProps<Id extends string = string> {
  label: string
  tabs: readonly TabItem<Id>[]
  value: Id
  onValueChange: (id: Id) => void
  loading?: boolean
  /** Attaches page CSS. It does not change behavior. */
  className?: string
  /** Attaches page CSS to the tab list, tabs, and panels. It does not change behavior. */
  classNames?: TabsClassNames
}

export function nextEnabledTab<Id extends string>(
  tabs: readonly TabItem<Id>[],
  current: Id,
  key: string,
  direction: "ltr" | "rtl",
): Id | undefined {
  const enabled = tabs.filter((item) => !item.disabled)
  if (enabled.length === 0) return undefined
  const index = enabled.findIndex((item) => item.id === current)
  const forward = direction === "rtl" ? "ArrowLeft" : "ArrowRight"
  const back = direction === "rtl" ? "ArrowRight" : "ArrowLeft"
  if (key === "Home") return enabled[0]?.id
  if (key === "End") return enabled[enabled.length - 1]?.id
  if (key !== forward && key !== back) return undefined
  const start = index < 0 ? 0 : index
  const step = key === forward ? 1 : -1
  const next = (start + step + enabled.length) % enabled.length
  return enabled[next]?.id
}

/** Switches among caller-supplied panels. Arrow keys, Home, and End move among enabled tabs. */
export function Tabs<Id extends string>({
  label,
  tabs,
  value,
  onValueChange,
  loading = false,
  className,
  classNames,
}: TabsProps<Id>) {
  const baseId = useId()

  function select(id: Id) {
    if (loading) return
    onValueChange(id)
  }

  return (
    <div className={cx("jw-tabs", className)} data-loading={loading ? "true" : undefined}>
      <div className={classNames?.tablist} role="tablist" aria-label={label} aria-busy={loading || undefined}>
        {tabs.map((tab) => {
          const tabId = `${baseId}-${tab.id}-tab`
          const panelId = `${baseId}-${tab.id}-panel`
          const selected = tab.id === value
          function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault()
              if (!tab.disabled) select(tab.id)
              return
            }
            const direction = event.currentTarget.closest("[dir]")?.getAttribute("dir") === "rtl" ? "rtl" : "ltr"
            const next = nextEnabledTab(tabs, value, event.key, direction)
            if (next === undefined) return
            event.preventDefault()
            select(next)
            const target = event.currentTarget.parentElement?.querySelector<HTMLButtonElement>(
              `[data-tab-id="${next}"]`,
            )
            target?.focus()
          }
          return (
            <button
              key={tab.id}
              id={tabId}
              data-tab-id={tab.id}
              className={cx("jw-tabs-tab", classNames?.tab)}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={tab.panel === undefined ? undefined : panelId}
              disabled={tab.disabled}
              data-selected={selected ? "true" : "false"}
              data-disabled={tab.disabled ? "true" : undefined}
              onClick={() => {
                if (tab.disabled) return
                select(tab.id)
              }}
              onKeyDown={onKeyDown}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      {tabs.map((tab) => {
        if (tab.panel === undefined) return null
        const tabId = `${baseId}-${tab.id}-tab`
        const panelId = `${baseId}-${tab.id}-panel`
        const selected = tab.id === value
        return (
          <div
            key={tab.id}
            id={panelId}
            className={classNames?.panel}
            role="tabpanel"
            aria-labelledby={tabId}
            hidden={!selected}
          >
            {selected ? tab.panel : null}
          </div>
        )
      })}
    </div>
  )
}

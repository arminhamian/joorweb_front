import "./Tabs.css"
import { useId, type KeyboardEvent, type ReactNode } from "react"

export interface TabItem<Id extends string = string> {
  id: Id
  label: string
  panel: ReactNode
  disabled?: boolean
}

export interface TabsProps<Id extends string = string> {
  label: string
  tabs: readonly TabItem<Id>[]
  value: Id
  onValueChange: (id: Id) => void
  loading?: boolean
}

/** Switches among caller-supplied panels. Arrow-key shortcuts stay unlisted in the spec, so they are not added. */
export function Tabs<Id extends string>({ label, tabs, value, onValueChange, loading = false }: TabsProps<Id>) {
  const baseId = useId()

  function select(id: Id) {
    if (loading) return
    onValueChange(id)
  }

  return (
    <div className="jw-tabs">
      <div role="tablist" aria-label={label} aria-busy={loading || undefined}>
        {tabs.map((tab) => {
          const tabId = `${baseId}-${tab.id}-tab`
          const panelId = `${baseId}-${tab.id}-panel`
          const selected = tab.id === value
          function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
            if (event.key !== "Enter" && event.key !== " ") return
            event.preventDefault()
            if (tab.disabled) return
            select(tab.id)
          }
          return (
            <button
              key={tab.id}
              id={tabId}
              className="jw-tabs-tab"
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={panelId}
              disabled={tab.disabled}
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
        const tabId = `${baseId}-${tab.id}-tab`
        const panelId = `${baseId}-${tab.id}-panel`
        const selected = tab.id === value
        return (
          <div
            key={tab.id}
            id={panelId}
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

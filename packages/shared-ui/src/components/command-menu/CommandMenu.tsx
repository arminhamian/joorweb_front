import { useId, useState } from "react"
import { cx } from "../class-names.ts"
import { stepIndex } from "../keyboard.ts"
import { TextInput } from "../text-input/TextInput.tsx"

export interface CommandItem {
  id: string
  label: string
  onSelect: () => void
}

export type CommandMenuClassNames = {
  input?: string
  list?: string
  item?: string
}

export interface CommandMenuProps {
  label: string
  items: readonly CommandItem[]
  className?: string
  classNames?: CommandMenuClassNames
}

/** Proposed: a shared palette that filters the caller list. It has no command backend. */
export function CommandMenu({ label, items, className, classNames }: CommandMenuProps) {
  const listId = useId()
  const [query, setQuery] = useState("")
  const [index, setIndex] = useState(0)
  const visible = items.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()))
  const current = visible[index] ?? visible[0]
  return (
    <div
      className={cx("jw-command-menu", className)}
      onKeyDown={(event) => {
        if (event.key === "Enter" && current) {
          event.preventDefault()
          current.onSelect()
          return
        }
        const next = stepIndex(visible.length, index, event.key)
        if (next === undefined) return
        event.preventDefault()
        setIndex(next)
      }}
    >
      <TextInput
        className={classNames?.input}
        type="search"
        role="combobox"
        aria-expanded
        aria-controls={listId}
        value={query}
        onChange={setQuery}
        aria-label={label}
      />
      <ul id={listId} className={classNames?.list} role="listbox">
        {visible.map((item) => (
          <li key={item.id}>
            <button
              className={classNames?.item}
              type="button"
              role="option"
              aria-selected={item.id === current?.id}
              onClick={item.onSelect}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

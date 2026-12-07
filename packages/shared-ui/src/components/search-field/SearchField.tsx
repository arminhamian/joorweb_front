import type { ReactNode } from "react"
import { cx } from "../class-names.ts"
import { TextInput } from "../text-input/TextInput.tsx"

export type SearchFieldClassNames = {
  input?: string
  results?: string
}

export interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
  onSearch?: (value: string) => void
  label: string
  /** Shown in the field. It is not the accessible name. */
  placeholder?: string
  /** Connects another label. The field name stays `label`. */
  id?: string
  results?: ReactNode
  className?: string
  classNames?: SearchFieldClassNames
}

/** Finds items in a set the caller owns. Proposed: this composes Text Input and does not run the query. */
export function SearchField({ value, onChange, onSearch, label, placeholder, id, results, className, classNames }: SearchFieldProps) {
  const open = results !== undefined && results !== null && results !== false
  return (
    <div className={cx("jw-search-field", className)} role="search" data-expanded={open ? "true" : "false"}>
      <TextInput
        className={classNames?.input}
        type="search"
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        aria-label={label}
        onKeyDown={(event) => {
          if (event.key === "Enter") onSearch?.(value)
        }}
      />
      {open ? (
        <div className={classNames?.results} role="region" aria-label={label}>
          {results}
        </div>
      ) : null}
    </div>
  )
}

import { cx } from "../class-names.ts"

export interface FilterCondition {
  id: string
  field: string
  operator: string
  value: string
}

export interface FilterBuilderProps {
  label: string
  conditions: readonly FilterCondition[]
  fields: readonly string[]
  operators: readonly string[]
  onChange: (conditions: FilterCondition[]) => void
  className?: string
}

/** Proposed: the caller owns the expression. This edits the condition list. */
export function FilterBuilder({ label, conditions, fields, operators, onChange, className }: FilterBuilderProps) {
  function update(id: string, patch: Partial<FilterCondition>) {
    onChange(conditions.map((item) => (item.id === id ? { ...item, ...patch } : item)))
  }
  return (
    <div className={cx("jw-filter-builder", className)} role="group" aria-label={label}>
      {conditions.map((condition) => (
        <div key={condition.id} data-condition={condition.id}>
          <select aria-label={`${condition.id} field`} value={condition.field} onChange={(event) => update(condition.id, { field: event.target.value })}>
            {fields.map((field) => (
              <option key={field} value={field}>
                {field}
              </option>
            ))}
          </select>
          <select aria-label={`${condition.id} operator`} value={condition.operator} onChange={(event) => update(condition.id, { operator: event.target.value })}>
            {operators.map((operator) => (
              <option key={operator} value={operator}>
                {operator}
              </option>
            ))}
          </select>
          <input aria-label={`${condition.id} value`} value={condition.value} onChange={(event) => update(condition.id, { value: event.target.value })} />
        </div>
      ))}
    </div>
  )
}

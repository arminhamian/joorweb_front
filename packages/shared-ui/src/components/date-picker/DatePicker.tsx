import { useId } from "react"
import { cx } from "../class-names.ts"
import { daysInMonth, defaultFormat, defaultParse, isoDate } from "./date-calendar.ts"

export type DatePickerClassNames = {
  control?: string
  grid?: string
  day?: string
}

export interface DatePickerProps {
  year: number
  /** 1 through 12. */
  month: number
  value?: string
  onChange: (value: string) => void
  label: string
  format?: (iso: string) => string
  parse?: (text: string) => string | null
  className?: string
  classNames?: DatePickerClassNames
}

/** A month grid. Proposed: ISO dates, with format and parse supplied by the caller. */
export function DatePicker({
  year,
  month,
  value,
  onChange,
  label,
  format = defaultFormat,
  parse = defaultParse,
  className,
  classNames,
}: DatePickerProps) {
  const labelId = useId()
  const count = daysInMonth(year, month)
  const days = Array.from({ length: count }, (_, index) => index + 1)
  return (
    <div className={cx("jw-date-picker", className)}>
      <div id={labelId} className={classNames?.control}>
        {value ? format(value) : label}
      </div>
      <div className={classNames?.grid} role="grid" aria-labelledby={labelId}>
        {days.map((day) => {
          const iso = isoDate(year, month, day)
          const selected = value === iso
          return (
            <button
              key={iso}
              className={classNames?.day}
              type="button"
              role="gridcell"
              aria-selected={selected}
              data-selected={selected ? "true" : "false"}
              onClick={() => onChange(parse(iso) ?? iso)}
            >
              {format(iso)}
            </button>
          )
        })}
      </div>
    </div>
  )
}

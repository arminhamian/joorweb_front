import { cx } from "../class-names.ts"

export type CurrencyInputClassNames = {
  amount?: string
  code?: string
}

export interface CurrencyInputProps {
  amount: string
  currency: string
  onAmountChange: (amount: string) => void
  label: string
  format?: (amount: string, currency: string) => string
  parse?: (text: string, currency: string) => string
  /** Shows the currency text. Omitted still shows it. */
  showCode?: boolean
  disabled?: boolean
  id?: string
  className?: string
  classNames?: CurrencyInputClassNames
}

/** Money as text plus a currency the caller names. Proposed: no built-in currency or locale. */
export function CurrencyInput({
  amount,
  currency,
  onAmountChange,
  label,
  format = (next) => next,
  parse = (text) => text,
  showCode = true,
  disabled = false,
  id,
  className,
  classNames,
}: CurrencyInputProps) {
  return (
    <span className={cx("jw-currency-input", className)} data-currency={currency}>
      <input
        className={classNames?.amount}
        id={id}
        inputMode="decimal"
        value={format(amount, currency)}
        disabled={disabled}
        aria-label={label}
        onChange={(event) => onAmountChange(parse(event.target.value, currency))}
      />
      {showCode ? <span className={classNames?.code}>{currency}</span> : null}
    </span>
  )
}

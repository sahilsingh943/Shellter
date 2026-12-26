import { useId, type ReactNode } from 'react'

interface Option {
  value: string
  title: string
  detail: string
  icon?: ReactNode
  disabled?: boolean
}

interface OptionListProps {
  label: string
  options: readonly Option[]
  value: string
  disabled?: boolean
  onChange: (value: string) => void
}

/** Radio buttons drawn as rows. */
export function OptionList({ label, options, value, disabled, onChange }: OptionListProps) {
  const name = useId()

  return (
    <fieldset className="dash-options" disabled={disabled}>
      <legend className="sr-only">{label}</legend>
      {options.map((option) => (
        <label key={option.value}>
          <input type="radio" name={name} value={option.value} checked={option.value === value} disabled={option.disabled} onChange={() => onChange(option.value)} />
          {option.icon}
          <span>{option.title}</span>
          <small>{option.detail}</small>
        </label>
      ))}
    </fieldset>
  )
}

import { useId, type InputHTMLAttributes, type ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

interface AuthFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  icon: LucideIcon
  hint?: string
  labelAction?: ReactNode
  inputAction?: ReactNode
}

export function AuthField({ label, icon: Icon, hint, labelAction, inputAction, ...input }: AuthFieldProps) {
  const id = useId()

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between text-sm">
        <label className="font-medium text-(--foreground)" htmlFor={id}>{label}</label>
        {labelAction}
      </div>
      <div className="relative">
        <Icon className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-(--muted-foreground)" size={20} strokeWidth={1.8} aria-hidden="true" />
        <input
          {...input}
          id={id}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className={`h-11 w-full rounded-(--radius-control) border border-(--control-border) bg-white pl-12 text-base text-(--foreground) placeholder:text-(--muted-foreground) ${inputAction ? 'pr-14' : 'pr-4'}`}
        />
        {inputAction}
      </div>
      {hint && <p className="mt-1.5 text-[0.8125rem] text-(--muted-foreground)" id={`${id}-hint`}>{hint}</p>}
    </div>
  )
}

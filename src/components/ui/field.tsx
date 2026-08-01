import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: ReactNode
  children: ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between text-[11px] uppercase tracking-[0.14em] text-muted">
        {label}
        {hint ? <span className="tracking-normal normal-case">{hint}</span> : null}
      </span>
      {children}
    </label>
  )
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        'h-11 w-full rounded-sm border border-line bg-ink px-3 text-[15px] text-paper',
        'placeholder:text-muted/60 transition-colors hover:border-raise focus:border-pulse',
        className
      )}
    />
  )
}

import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'ghost' | 'outline' | 'danger'
type Size = 'sm' | 'md' | 'lg'

const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-pulse text-ink font-semibold hover:bg-pulse-deep hover:text-paper disabled:bg-line disabled:text-muted',
  outline:
    'border border-line bg-transparent text-paper hover:bg-raise disabled:text-muted',
  ghost: 'bg-transparent text-muted hover:bg-raise hover:text-paper',
  danger: 'border border-line bg-transparent text-paper hover:bg-pulse-deep hover:border-pulse-deep',
}

const SIZES: Record<Size, string> = {
  sm: 'h-8 px-3 text-[13px]',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-[15px]',
}

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: Props) {
  return (
    <button
      {...props}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-sm transition-colors',
        'disabled:cursor-not-allowed',
        VARIANTS[variant],
        SIZES[size],
        className
      )}
    />
  )
}

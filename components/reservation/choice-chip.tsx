'use client'

import { cn } from '@/lib/utils'

type ChoiceChipProps = {
  selected: boolean
  onSelect: () => void
  children: React.ReactNode
  className?: string
  disabled?: boolean
  label?: string
}

export function ChoiceChip({ selected, onSelect, children, className, disabled, label }: ChoiceChipProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={label}
      disabled={disabled}
      onClick={onSelect}
      className={cn(
        'flex min-h-12 items-center justify-center rounded-2xl border px-3 py-2.5 text-sm font-semibold tabular-nums transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40',
        selected
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-secondary/60',
        className,
      )}
    >
      {children}
    </button>
  )
}

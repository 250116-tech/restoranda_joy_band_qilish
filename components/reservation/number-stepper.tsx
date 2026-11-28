'use client'

import { Minus, Plus } from 'lucide-react'
import { useId } from 'react'
import { cn } from '@/lib/utils'

type NumberStepperProps = {
  label: string
  value: number
  min: number
  max?: number
  onChange: (value: number) => void
  unit?: string
  hint?: React.ReactNode
  className?: string
}

export function NumberStepper({ label, value, min, max, onChange, unit, hint, className }: NumberStepperProps) {
  const id = useId()
  const canDecrease = value > min
  const canIncrease = max === undefined || value < max

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="flex items-center justify-between gap-4">
        <span id={id} className="text-sm font-semibold">
          {label}
        </span>
        <div role="group" aria-labelledby={id} className="flex items-center gap-1 rounded-2xl border bg-card p-1">
          <button
            type="button"
            onClick={() => onChange(value - 1)}
            disabled={!canDecrease}
            aria-label={`${label}: kamaytirish`}
            className="flex size-11 items-center justify-center rounded-xl text-primary transition-colors hover:bg-secondary disabled:pointer-events-none disabled:opacity-35"
          >
            <Minus className="size-5" aria-hidden="true" />
          </button>
          <output aria-live="polite" className="min-w-16 text-center text-lg font-bold tabular-nums">
            {value}
            {unit ? <span className="ml-1 text-sm font-medium text-muted-foreground">{unit}</span> : null}
          </output>
          <button
            type="button"
            onClick={() => onChange(value + 1)}
            disabled={!canIncrease}
            aria-label={`${label}: oshirish`}
            className="flex size-11 items-center justify-center rounded-xl text-primary transition-colors hover:bg-secondary disabled:pointer-events-none disabled:opacity-35"
          >
            <Plus className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      {hint ? <div className="text-sm text-muted-foreground">{hint}</div> : null}
    </div>
  )
}

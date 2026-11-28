'use client'

import { ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

const STEPS = ['Joy', 'Vaqt', "To'lov"]

type ScreenHeaderProps = {
  step?: 1 | 2 | 3
  title: string
  description?: string
  onBack?: () => void
}

export function ScreenHeader({ step, title, description, onBack }: ScreenHeaderProps) {
  return (
    <div className="flex flex-col gap-5">
      {step ? (
        <div className="flex items-center gap-3">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              aria-label="Orqaga"
              className="-ml-2 flex size-11 shrink-0 items-center justify-center rounded-full text-primary transition-colors hover:bg-secondary"
            >
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
          ) : null}
          <ol className="flex flex-1 items-center gap-2" aria-label={`${step}-qadam, jami 3`}>
            {STEPS.map((label, i) => {
              const index = i + 1
              const active = index === step
              const done = index < step
              return (
                <li key={label} className="flex flex-1 flex-col gap-1.5">
                  <span
                    className={cn(
                      'h-1.5 rounded-full transition-colors',
                      done || active ? 'bg-primary' : 'bg-border',
                    )}
                  />
                  <span
                    aria-current={active ? 'step' : undefined}
                    className={cn('text-xs font-medium', active ? 'text-primary' : 'text-muted-foreground')}
                  >
                    {label}
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      ) : null}
      <div className="flex flex-col gap-1.5">
        <h1 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
        {description ? <p className="text-pretty text-base text-muted-foreground">{description}</p> : null}
      </div>
    </div>
  )
}

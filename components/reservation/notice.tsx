import { AlertTriangle, CircleAlert, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

type NoticeProps = {
  variant?: 'info' | 'warning' | 'error' | 'highlight'
  title?: string
  children: React.ReactNode
  className?: string
}

const STYLES = {
  info: 'bg-secondary text-secondary-foreground border-transparent',
  highlight: 'bg-accent/20 border-accent/60 text-foreground',
  warning: 'bg-accent/20 border-accent/60 text-foreground',
  error: 'bg-destructive/8 border-destructive/30 text-destructive',
}

const ICONS = {
  info: Info,
  highlight: Info,
  warning: AlertTriangle,
  error: CircleAlert,
}

export function Notice({ variant = 'info', title, children, className }: NoticeProps) {
  const Icon = ICONS[variant]
  return (
    <div
      role={variant === 'error' ? 'alert' : undefined}
      className={cn('flex gap-3 rounded-2xl border p-4 text-sm leading-relaxed', STYLES[variant], className)}
    >
      <Icon
        className={cn('mt-0.5 size-5 shrink-0', variant === 'warning' || variant === 'highlight' ? 'text-accent-foreground' : '')}
        aria-hidden="true"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {title ? <p className="font-semibold">{title}</p> : null}
        <div>{children}</div>
      </div>
    </div>
  )
}

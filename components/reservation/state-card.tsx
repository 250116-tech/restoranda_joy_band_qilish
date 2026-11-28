import type { LucideIcon } from 'lucide-react'

type StateCardProps = {
  icon: LucideIcon
  title: string
  description?: string
  action: React.ReactNode
}

export function StateCard({ icon: Icon, title, description, action }: StateCardProps) {
  return (
    <div role="alert" className="mx-auto flex w-full max-w-md flex-col items-center gap-6 rounded-3xl border bg-card px-6 py-10 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-muted text-primary">
        <Icon className="size-8" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-2">
        <h1 className="text-balance text-2xl font-bold">{title}</h1>
        {description ? <p className="text-pretty text-muted-foreground">{description}</p> : null}
      </div>
      <div className="w-full">{action}</div>
    </div>
  )
}

import { Utensils } from 'lucide-react'

export function Brand() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <Utensils className="size-4" aria-hidden="true" />
      </span>
      <span className="text-lg font-bold tracking-tight">{"Navro'z"}</span>
    </div>
  )
}

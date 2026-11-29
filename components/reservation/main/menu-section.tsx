'use client'

import { withBase } from '@/lib/base'
import Image from 'next/image'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { formatSom } from '@/lib/booking'
import { MENU, type MenuItem } from '@/lib/menu'

export function MenuSection() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-3xl font-bold tracking-tight">Restoran menyusi</h1>
        <p className="text-muted-foreground">{"Taomlar bilan oldindan tanishib chiqing."}</p>
      </div>

      <Tabs defaultValue={MENU[0].id} className="gap-5">
        <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:px-0">
          <TabsList className="h-auto! w-max gap-2 bg-transparent p-0">
            {MENU.map((c) => (
              <TabsTrigger
                key={c.id}
                value={c.id}
                className="h-11! flex-none rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground data-active:border-primary data-active:bg-primary! data-active:text-primary-foreground!"
              >
                {c.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {MENU.map((c) => (
          <TabsContent key={c.id} value={c.id}>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {c.items.map((item) => (
                <FoodCard key={item.id} item={item} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <p className="text-center text-sm text-muted-foreground">{"Narxlarga xizmat haqi qo'shilmagan."}</p>
    </div>
  )
}

function FoodCard({ item }: { item: MenuItem }) {
  return (
    <article className="flex gap-4 rounded-3xl border bg-card p-3 sm:flex-col sm:p-0 sm:overflow-hidden">
      <div className="relative size-28 shrink-0 overflow-hidden rounded-2xl sm:aspect-[4/3] sm:size-auto sm:w-full sm:rounded-none">
        <Image src={withBase(item.image)} alt={item.name} fill sizes="(min-width: 640px) 33vw, 112px" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 py-1 sm:p-4 sm:pt-0">
        <div className="flex flex-col gap-1">
          <h3 className="font-bold leading-snug">{item.name}</h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
        </div>
        <p className="font-bold text-primary tabular-nums">{formatSom(item.price)}</p>
      </div>
    </article>
  )
}

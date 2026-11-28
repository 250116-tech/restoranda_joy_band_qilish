'use client'

import { Check, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useBooking } from '@/components/reservation/booking-provider'
import { ChoiceChip } from '@/components/reservation/choice-chip'
import { NumberStepper } from '@/components/reservation/number-stepper'
import { ScreenHeader } from '@/components/reservation/screen-header'
import { StickyAction } from '@/components/reservation/sticky-action'
import { SummaryRow } from '@/components/reservation/booking-summary'
import { MAX_MERGE, TABLE_TYPES, getCapacity, getTableType, type TableType } from '@/lib/booking'
import { cn } from '@/lib/utils'

export function TableTypeScreen() {
  const { draft, updateDraft, tables, goTo } = useBooking()
  const type = draft.tableTypeId ? getTableType(draft.tableTypeId) : null

  function selectType(next: TableType) {
    if (next.id === draft.tableTypeId) return
    updateDraft({
      tableTypeId: next.id,
      startTable: null,
      mergeCount: 1,
      guests: Math.min(draft.guests, getCapacity(next, 1)),
    })
  }

  function setMergeCount(count: number) {
    if (!type) return
    updateDraft({ mergeCount: count, guests: Math.min(draft.guests, getCapacity(type, count)) })
  }

  return (
    <div className="flex flex-col gap-8">
      <ScreenHeader step={1} title="Joy tanlang" description="Stol turini va raqamini tanlang." />

      <div role="radiogroup" aria-label="Stol turi" className="grid grid-cols-2 gap-3 md:gap-4">
        {TABLE_TYPES.map((t) => (
          <TableTypeCard key={t.id} type={t} selected={t.id === draft.tableTypeId} onSelect={() => selectType(t)} />
        ))}
      </div>

      {type ? (
        <section aria-labelledby="table-info" className="flex flex-col gap-6 rounded-3xl border bg-card p-5 md:p-6">
          <div className="flex flex-col gap-1">
            <h2 id="table-info" className="text-lg font-bold">
              {type.label} stol
            </h2>
            <dl className="divide-y divide-border">
              <SummaryRow
                label="Sig'im"
                value={type.mergeable ? `${getCapacity(type, draft.mergeCount)} kishigacha` : `${type.seats} kishigacha`}
              />
              <SummaryRow label="Xizmat haqi" value={`${type.servicePct}%`} />
              <SummaryRow label="Birlashtirish" value={type.mergeable ? 'Ha' : "Yo'q"} />
            </dl>
            <p className="rounded-xl bg-secondary px-3 py-2.5 text-sm text-secondary-foreground">
              {"Xizmat haqi restoranda yakuniy hisobga qo'shiladi."}
            </p>
          </div>

          {type.mergeable ? (
            <NumberStepper
              label="Nechta stol birlashtiriladi?"
              value={draft.mergeCount}
              min={1}
              max={MAX_MERGE}
              onChange={setMergeCount}
              hint="Yonma-yon stollar birlashtiriladi"
            />
          ) : null}

          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-3">
              <h3 id="table-number" className="text-sm font-semibold">
                Stol raqami
              </h3>
              {tables.length ? (
                <span className="text-sm text-muted-foreground">
                  Tanlangan: <span className="font-semibold text-foreground">{tables.join(', ')}</span>
                </span>
              ) : null}
            </div>
            <div role="radiogroup" aria-labelledby="table-number" className="grid grid-cols-5 gap-2 sm:grid-cols-10">
              {Array.from({ length: type.range[1] - type.range[0] + 1 }, (_, i) => type.range[0] + i).map((n) => (
                <ChoiceChip
                  key={n}
                  selected={tables.includes(n)}
                  onSelect={() => updateDraft({ startTable: n })}
                  label={`${n}-stol`}
                >
                  {n}
                </ChoiceChip>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <StickyAction>
        <Button
          size="lg"
          className="h-14 w-full rounded-2xl text-base font-semibold"
          disabled={!type || !tables.length}
          onClick={() => goTo('schedule')}
        >
          Davom etish
        </Button>
      </StickyAction>
    </div>
  )
}

function TableTypeCard({ type, selected, onSelect }: { type: TableType; selected: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        'relative flex min-h-40 flex-col justify-between gap-4 rounded-3xl border-2 bg-card p-4 text-left transition-all focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none md:p-5',
        selected ? 'border-primary shadow-sm' : 'border-transparent shadow-[0_1px_0_0_var(--border)] hover:border-primary/30',
      )}
    >
      <span className="flex items-start justify-between gap-2">
        <span
          className={cn(
            'flex size-11 items-center justify-center rounded-2xl transition-colors',
            selected ? 'bg-primary text-primary-foreground' : 'bg-secondary text-primary',
          )}
        >
          <Users className="size-5" aria-hidden="true" />
        </span>
        <span
          className={cn(
            'flex size-6 items-center justify-center rounded-full border-2 transition-colors',
            selected ? 'border-primary bg-primary text-primary-foreground' : 'border-border',
          )}
          aria-hidden="true"
        >
          {selected ? <Check className="size-3.5" strokeWidth={3} /> : null}
        </span>
      </span>
      <span className="flex flex-col gap-1.5">
        <span className="text-xl font-bold leading-tight">{type.label}</span>
        <span className="text-xs text-muted-foreground">
          Stollar {type.range[0]}–{type.range[1]}
        </span>
        <span className="mt-1 flex flex-col gap-0.5 text-sm">
          <span>
            Xizmat: <span className="font-semibold">{type.servicePct}%</span>
          </span>
          <span>
            Birlashtirish: <span className="font-semibold">{type.mergeable ? 'Ha' : "Yo'q"}</span>
          </span>
        </span>
      </span>
    </button>
  )
}

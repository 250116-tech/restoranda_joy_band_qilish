'use client'

import { Check, CreditCard } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

export type PaymentMethod = 'click' | 'payme' | 'card'
export type CardDetails = { mode: 'new' | 'saved'; number: string; expiry: string }

const SAVED_CARD = { brand: 'Uzcard', last4: '4242' }

function ClickLogo() {
  return (
    <span className="flex items-center gap-1.5" aria-hidden="true">
      <span className="flex size-6 items-center justify-center rounded-full bg-[#0a63ff]">
        <span className="size-2.5 rounded-full bg-white" />
      </span>
      <span className="text-lg font-extrabold tracking-tight text-[#0a63ff]">click</span>
    </span>
  )
}

function PaymeLogo() {
  return (
    <span className="text-lg font-extrabold tracking-tight" aria-hidden="true">
      <span className="text-[#1f2a37]">pay</span>
      <span className="text-[#18b7b7]">me</span>
    </span>
  )
}

function CardLogo() {
  return (
    <span className="flex items-center gap-1.5 text-primary" aria-hidden="true">
      <CreditCard className="size-6" />
    </span>
  )
}

const METHODS: { id: PaymentMethod; label: string; logo: React.ReactNode }[] = [
  { id: 'click', label: 'Click', logo: <ClickLogo /> },
  { id: 'payme', label: 'Payme', logo: <PaymeLogo /> },
  { id: 'card', label: 'Karta ulash', logo: <CardLogo /> },
]

function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ')
}

function formatExpiry(value: string) {
  const d = value.replace(/\D/g, '').slice(0, 4)
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
}

type PaymentMethodPickerProps = {
  method: PaymentMethod
  onMethodChange: (method: PaymentMethod) => void
  card: CardDetails
  onCardChange: (card: CardDetails) => void
  error?: string | null
}

export function PaymentMethodPicker({ method, onMethodChange, card, onCardChange, error }: PaymentMethodPickerProps) {
  return (
    <section aria-labelledby="method-title" className="flex flex-col gap-4 rounded-3xl border bg-card p-5 md:p-6">
      <h2 id="method-title" className="text-lg font-bold">
        {"To'lov usuli"}
      </h2>
      <div role="radiogroup" aria-labelledby="method-title" className="grid grid-cols-3 gap-2 md:gap-3">
        {METHODS.map((m) => {
          const selected = m.id === method
          return (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onMethodChange(m.id)}
              aria-label={m.label}
              className={cn(
                'relative flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-2xl border-2 bg-background px-2 py-3 transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none',
                selected ? 'border-primary' : 'border-border hover:border-primary/40',
              )}
            >
              {m.logo}
              {m.id === 'card' ? <span className="text-xs font-semibold text-muted-foreground">{m.label}</span> : null}
              {selected ? (
                <span className="absolute top-1.5 right-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                </span>
              ) : null}
            </button>
          )
        })}
      </div>

      {method === 'card' ? (
        <div className="flex flex-col gap-3">
          <div role="radiogroup" aria-label="Karta" className="flex flex-col gap-2">
            <CardOption selected={card.mode === 'saved'} onSelect={() => onCardChange({ ...card, mode: 'saved' })}>
              <span className="flex flex-col">
                <span className="text-sm font-semibold">Saqlangan karta</span>
                <span className="text-sm text-muted-foreground tabular-nums">
                  {`${SAVED_CARD.brand} •••• ${SAVED_CARD.last4}`}
                </span>
              </span>
            </CardOption>
            <CardOption selected={card.mode === 'new'} onSelect={() => onCardChange({ ...card, mode: 'new' })}>
              <span className="text-sm font-semibold">Yangi karta ulash</span>
            </CardOption>
          </div>

          {card.mode === 'new' ? (
            <div className="grid grid-cols-[1fr_7rem] gap-3">
              <div className="flex flex-col gap-2">
                <Label htmlFor="card-number">Karta raqami</Label>
                <Input
                  id="card-number"
                  inputMode="numeric"
                  autoComplete="cc-number"
                  placeholder="8600 0000 0000 0000"
                  value={formatCardNumber(card.number)}
                  onChange={(e) => onCardChange({ ...card, number: e.target.value.replace(/\D/g, '').slice(0, 16) })}
                  aria-invalid={Boolean(error)}
                  className="h-12 rounded-xl bg-background px-4 text-base tabular-nums"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="card-expiry">Amal muddati</Label>
                <Input
                  id="card-expiry"
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  placeholder="OO/YY"
                  value={formatExpiry(card.expiry)}
                  onChange={(e) => onCardChange({ ...card, expiry: formatExpiry(e.target.value) })}
                  aria-invalid={Boolean(error)}
                  className="h-12 rounded-xl bg-background px-4 text-base tabular-nums"
                />
              </div>
            </div>
          ) : null}
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>
      ) : null}
    </section>
  )
}

function CardOption({ selected, onSelect, children }: { selected: boolean; onSelect: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        'flex min-h-14 items-center gap-3 rounded-2xl border bg-background px-4 py-3 text-left transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none',
        selected ? 'border-primary' : 'border-border hover:border-primary/40',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'flex size-5 shrink-0 items-center justify-center rounded-full border-2',
          selected ? 'border-primary' : 'border-input',
        )}
      >
        {selected ? <span className="size-2.5 rounded-full bg-primary" /> : null}
      </span>
      {children}
    </button>
  )
}

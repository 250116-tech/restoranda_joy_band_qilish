'use client'

import { withBase } from '@/lib/base'
import { Loader2, Lock, RotateCcw, TimerOff, CalendarX2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useBooking } from '@/components/reservation/booking-provider'
import { BookingSummary } from '@/components/reservation/booking-summary'
import { DepositRules } from '@/components/reservation/deposit-rules'
import { HoldCountdown } from '@/components/reservation/hold-countdown'
import { PaymentMethodPicker, type CardDetails, type PaymentMethod } from '@/components/reservation/payment-method-picker'
import { ScreenHeader } from '@/components/reservation/screen-header'
import { StateCard } from '@/components/reservation/state-card'
import { StickyAction } from '@/components/reservation/sticky-action'
import { DEPOSIT_PER_GUEST_HOUR, formatNumber, formatSom, getTableType, type Booking } from '@/lib/booking'

function formatPhone(digits: string) {
  const d = digits.slice(0, 9)
  const parts = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)]
  let out = parts[0]
  if (parts[1]) out += ` ${parts[1]}`
  if (parts[2]) out += `-${parts[2]}`
  if (parts[3]) out += `-${parts[3]}`
  return out
}

type Status = 'form' | 'expired' | 'failed'

export function PaymentScreen() {
  const { draft, deposit, toRequest, goTo, updateDraft, startNewBooking, confirmBooking } = useBooking()
  const request = toRequest()
  const [status, setStatus] = useState<Status>('form')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [method, setMethod] = useState<PaymentMethod>('click')
  const [card, setCard] = useState<CardDetails>({ mode: 'saved', number: '', expiry: '' })
  const [agreed, setAgreed] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [paying, setPaying] = useState(false)

  const hasRequest = Boolean(request)
  useEffect(() => {
    if (!draft.holdExpiresAt || !hasRequest) setStatus('expired')
  }, [draft.holdExpiresAt, hasRequest])

  if (!request) return null
  const type = getTableType(request.tableTypeId)

  if (status === 'expired') {
    return (
      <StateCard
        icon={TimerOff}
        title="Vaqt tugadi"
        description="Joy siz uchun ushlab turilgan vaqt tugadi. Iltimos, band qilishni qaytadan boshlang."
        action={
          <Button size="lg" className="h-14 w-full rounded-2xl text-base font-semibold" onClick={startNewBooking}>
            <RotateCcw className="size-5" aria-hidden="true" />
            Qaytadan boshlash
          </Button>
        }
      />
    )
  }

  if (status === 'failed') {
    return (
      <StateCard
        icon={CalendarX2}
        title="Joy mavjud emas, boshqa vaqtni tanlang"
        action={
          <Button
            size="lg"
            className="h-14 w-full rounded-2xl text-base font-semibold"
            onClick={() => {
              updateDraft({ holdExpiresAt: null, holdId: null })
              goTo('schedule')
            }}
          >
            Boshqa vaqt tanlash
          </Button>
        }
      />
    )
  }

  const errors = {
    name: name.trim().length < 2 ? 'Ismingizni kiriting' : null,
    phone: phone.length !== 9 ? "Telefon raqamini to'liq kiriting" : null,
    card:
      method === 'card' && card.mode === 'new' && (card.number.replace(/\D/g, '').length !== 16 || !/^\d{2}\/\d{2}$/.test(card.expiry))
        ? "Karta ma'lumotlarini to'liq kiriting"
        : null,
  }
  const hasErrors = Boolean(errors.name || errors.phone || errors.card)

  async function pay() {
    setSubmitted(true)
    if (hasErrors || !request || !draft.holdExpiresAt || !draft.holdId) return
    setPaying(true)
    try {
      const res = await fetch(withBase('/api/payment'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          booking: request,
          holdId: draft.holdId,
          name,
          phone: `+998${phone}`,
          method,
          card: method === 'card' ? card : undefined,
        }),
      })
      const data: { success: boolean; bookingId?: string; deposit?: number; booking?: Booking } = await res.json()
      if (!data.success || !data.bookingId) {
        setStatus('failed')
        return
      }
      confirmBooking(
        data.booking ?? {
          ...request,
          id: data.bookingId,
          name: name.trim(),
          phone: `+998 ${formatPhone(phone)}`,
          deposit: data.deposit ?? deposit,
          servicePct: type.servicePct,
          createdAt: Date.now(),
        },
      )
      goTo('success')
    } catch {
      setStatus('failed')
    } finally {
      setPaying(false)
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <ScreenHeader step={3} title="Joy mavjud. To'lovni amalga oshiring." />

      {draft.holdExpiresAt ? <HoldCountdown expiresAt={draft.holdExpiresAt} onExpire={() => setStatus('expired')} /> : null}

      <section aria-labelledby="summary-title" className="flex flex-col gap-2 rounded-3xl border bg-card p-5 md:p-6">
        <h2 id="summary-title" className="text-lg font-bold">
          Band qilish tafsilotlari
        </h2>
        <BookingSummary booking={request} />
      </section>

      <section aria-labelledby="deposit-title" className="flex flex-col gap-2 rounded-3xl bg-primary p-5 text-primary-foreground md:p-6">
        <h2 id="deposit-title" className="text-sm font-medium opacity-85">
          {"To'lanadigan zalog"}
        </h2>
        <p className="text-4xl font-bold tracking-tight tabular-nums">{formatSom(deposit)}</p>
        <p className="text-sm tabular-nums opacity-90">
          {`${request.guests} kishi × ${request.duration} soat × ${formatNumber(DEPOSIT_PER_GUEST_HOUR)} = ${formatSom(deposit)}`}
        </p>
      </section>

      <DepositRules servicePct={type.servicePct} deposit={deposit} />

      <section aria-labelledby="contact-title" className="flex flex-col gap-4 rounded-3xl border bg-card p-5 md:p-6">
        <h2 id="contact-title" className="text-lg font-bold">
          {"Ma'lumotlaringiz"}
        </h2>
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Ism</Label>
          <Input
            id="name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ismingiz"
            aria-invalid={submitted && Boolean(errors.name)}
            aria-describedby={submitted && errors.name ? 'name-error' : undefined}
            className="h-12 rounded-xl bg-background px-4 text-base"
          />
          {submitted && errors.name ? (
            <p id="name-error" className="text-sm text-destructive">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone">Telefon</Label>
          <div className="flex h-12 items-center overflow-hidden rounded-xl border border-input bg-background focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-aria-invalid:border-destructive">
            <span className="flex h-full items-center border-r bg-muted px-3.5 text-base font-semibold text-muted-foreground">
              +998
            </span>
            <input
              id="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              value={formatPhone(phone)}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 9))}
              placeholder="90 123-45-67"
              aria-invalid={submitted && Boolean(errors.phone)}
              aria-describedby={submitted && errors.phone ? 'phone-error' : undefined}
              className="h-full min-w-0 flex-1 bg-transparent px-3.5 text-base tabular-nums outline-none placeholder:text-muted-foreground"
            />
          </div>
          {submitted && errors.phone ? (
            <p id="phone-error" className="text-sm text-destructive">
              {errors.phone}
            </p>
          ) : null}
        </div>
      </section>

      <PaymentMethodPicker
        method={method}
        onMethodChange={setMethod}
        card={card}
        onCardChange={setCard}
        error={submitted ? errors.card : null}
      />

      <label htmlFor="agree" className="flex cursor-pointer items-start gap-3 rounded-2xl border bg-card p-4">
        <Checkbox
          id="agree"
          checked={agreed}
          onCheckedChange={(checked) => setAgreed(checked === true)}
          className="mt-0.5 size-5"
        />
        <span className="text-sm leading-relaxed">{"Zalog va band qilish qoidalari bilan tanishdim va roziman."}</span>
      </label>

      <StickyAction>
        <Button
          size="lg"
          className="h-14 w-full rounded-2xl text-base font-semibold"
          disabled={!agreed || paying}
          onClick={pay}
          aria-busy={paying}
        >
          {paying ? (
            <>
              <Loader2 className="size-5 animate-spin" aria-hidden="true" />
              {"To'lov amalga oshirilmoqda..."}
            </>
          ) : (
            <>
              <Lock className="size-4" aria-hidden="true" />
              {`To'lash va band qilish · ${formatSom(deposit)}`}
            </>
          )}
        </Button>
      </StickyAction>
    </div>
  )
}

'use client'

import { withBase } from '@/lib/base'
import { uz } from 'date-fns/locale'
import { Clock, Loader2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { useBooking } from '@/components/reservation/booking-provider'
import { ChoiceChip } from '@/components/reservation/choice-chip'
import { DepositPreview } from '@/components/reservation/deposit-preview'
import { Notice } from '@/components/reservation/notice'
import { NumberStepper } from '@/components/reservation/number-stepper'
import { ScreenHeader } from '@/components/reservation/screen-header'
import { StickyAction } from '@/components/reservation/sticky-action'
import {
  fromIsoDate,
  getEndTime,
  getMaxDuration,
  getTimeSlots,
  timeToMinutes,
  toIsoDate,
} from '@/lib/booking'

const NOT_AVAILABLE = 'Joy mavjud emas, boshqa vaqtni tanlang'

function getAvailableSlots(date: string | null) {
  const slots = getTimeSlots()
  if (!date) return slots
  const now = new Date()
  if (date !== toIsoDate(now)) return slots
  const nowMinutes = now.getHours() * 60 + now.getMinutes()
  return slots.filter((s) => timeToMinutes(s) > nowMinutes)
}

export function ScheduleScreen() {
  const { draft, updateDraft, capacity, goTo, toRequest } = useBooking()
  const [checking, setChecking] = useState(false)
  const [failed, setFailed] = useState(false)

  const today = useMemo(() => {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    return d
  }, [])

  const slots = getAvailableSlots(draft.date)
  const maxDuration = draft.start ? getMaxDuration(draft.start) : getMaxDuration(slots[0] ?? '22:00')

  function update(patch: Parameters<typeof updateDraft>[0]) {
    setFailed(false)
    updateDraft(patch)
  }

  function selectDate(date: Date | undefined) {
    if (!date) return
    const iso = toIsoDate(date)
    const stillValid = draft.start && getAvailableSlots(iso).includes(draft.start)
    update({ date: iso, start: stillValid ? draft.start : null })
  }

  function selectStart(start: string) {
    update({ start, duration: Math.min(draft.duration, getMaxDuration(start)) })
  }

  async function checkAvailability() {
    const request = toRequest()
    if (!request) return
    setChecking(true)
    setFailed(false)
    try {
      const res = await fetch(withBase('/api/availability'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      })
      const data: { available: boolean; holdExpiresAt?: number; holdId?: string } = await res.json()
      if (data.available && data.holdExpiresAt && data.holdId) {
        updateDraft({ holdExpiresAt: data.holdExpiresAt, holdId: data.holdId })
        goTo('payment')
        return
      }
      setFailed(true)
    } catch {
      setFailed(true)
    } finally {
      setChecking(false)
    }
  }

  const ready = Boolean(draft.date && draft.start)

  return (
    <div className="flex flex-col gap-8">
      <ScreenHeader
        step={2}
        title="Sana va vaqt"
        description="Tashrif kuni, vaqti va mehmonlar sonini tanlang."
        onBack={() => goTo('table')}
      />

      <section aria-labelledby="date-title" className="flex flex-col gap-3">
        <h2 id="date-title" className="text-lg font-bold">
          Sana
        </h2>
        <div className="rounded-3xl border bg-card p-3">
          <Calendar
            mode="single"
            locale={uz}
            weekStartsOn={1}
            selected={draft.date ? fromIsoDate(draft.date) : undefined}
            onSelect={selectDate}
            disabled={{ before: today }}
            defaultMonth={draft.date ? fromIsoDate(draft.date) : today}
            className="w-full bg-transparent p-0 [--cell-size:--spacing(11)]"
            classNames={{ root: 'w-full' }}
          />
        </div>
      </section>

      <section aria-labelledby="time-title" className="flex flex-col gap-3">
        <h2 id="time-title" className="text-lg font-bold">
          Boshlanish vaqti
        </h2>
        {slots.length ? (
          <div role="radiogroup" aria-labelledby="time-title" className="grid grid-cols-4 gap-2 sm:grid-cols-6">
            {slots.map((slot) => (
              <ChoiceChip key={slot} selected={draft.start === slot} onSelect={() => selectStart(slot)}>
                {slot}
              </ChoiceChip>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Bugun uchun vaqt qolmadi. Boshqa sanani tanlang.</p>
        )}
      </section>

      <section aria-label="Davomiylik va mehmonlar" className="flex flex-col gap-6 rounded-3xl border bg-card p-5 md:p-6">
        <NumberStepper
          label="Davomiylik"
          unit="soat"
          value={draft.duration}
          min={1}
          max={maxDuration}
          onChange={(duration) => update({ duration })}
          hint={
            draft.start ? (
              <span className="flex items-center gap-1.5 text-foreground">
                <Clock className="size-4 text-primary" aria-hidden="true" />
                Tugash vaqti: <span className="font-bold">{getEndTime(draft.start, draft.duration)}</span>
              </span>
            ) : (
              'Restoran 23:00 da yopiladi.'
            )
          }
        />
        <div className="h-px bg-border" />
        <NumberStepper
          label="Odamlar soni"
          unit="kishi"
          value={draft.guests}
          min={1}
          max={capacity}
          onChange={(guests) => update({ guests })}
          hint={`Ko'pi bilan ${capacity} kishi`}
        />
      </section>

      <Notice variant="warning">
        {
          "Band qilingan vaqt qat'iy. Vaqt tugagach joyni bo'shatish majburiy, vaqtni uzaytirib bo'lmaydi. Davomiylikni ehtiyotkorlik bilan tanlang."
        }
      </Notice>

      <DepositPreview guests={draft.guests} hours={draft.duration} />

      <StickyAction>
        {failed ? <Notice variant="error">{NOT_AVAILABLE}</Notice> : null}
        <Button
          size="lg"
          className="h-14 w-full rounded-2xl text-base font-semibold"
          disabled={!ready || checking}
          onClick={checkAvailability}
          aria-busy={checking}
        >
          {checking ? (
            <>
              <Loader2 className="size-5 animate-spin" aria-hidden="true" />
              Tekshirilmoqda...
            </>
          ) : (
            'Joyni tekshirish'
          )}
        </Button>
      </StickyAction>
    </div>
  )
}

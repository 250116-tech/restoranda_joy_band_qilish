import { DEPOSIT_PER_GUEST_HOUR, calcDeposit, formatNumber, formatSom } from '@/lib/booking'

export function DepositPreview({ guests, hours }: { guests: number; hours: number }) {
  return (
    <section aria-label="Zalog" className="flex flex-col gap-3 rounded-3xl bg-primary p-5 text-primary-foreground md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="text-sm font-medium opacity-85">Zalog</span>
        <span className="text-2xl font-bold tabular-nums" aria-live="polite">
          {formatSom(calcDeposit(guests, hours))}
        </span>
      </div>
      <p className="text-sm tabular-nums opacity-90">
        {`Zalog: ${formatNumber(DEPOSIT_PER_GUEST_HOUR)} so'm × ${guests} odam × ${hours} soat = ${formatSom(calcDeposit(guests, hours))}`}
      </p>
      <p className="text-xs leading-relaxed opacity-75">
        {
          "Zalog restoranda to'lanadigan hisobingizga qo'shib hisoblanadi. Hisob zalogdan kam bo'lsa yoki mijoz kelmasa, zalog qaytarilmaydi."
        }
      </p>
    </section>
  )
}

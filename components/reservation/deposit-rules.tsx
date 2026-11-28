import { Info } from 'lucide-react'
import { formatNumber } from '@/lib/booking'

export function DepositRules({ servicePct, deposit }: { servicePct: number; deposit: number }) {
  const food = Math.ceil((deposit + 200_000) / 100_000) * 100_000
  const bill = Math.round(food * (1 + servicePct / 100))
  const toPay = bill - deposit

  const rules = [
    `Yakuniy hisob = taomlar narxi + xizmat haqi (${servicePct}%).`,
    'Zalog yakuniy hisobingizdan ayriladi.',
    "Hisob zalogdan ko'p bo'lsa, faqat farqini to'laysiz.",
    "Hisob zalogdan kam bo'lsa, zalog qaytarilmaydi.",
    'Mijoz kelmasa, zalog qaytarilmaydi.',
  ]

  return (
    <section aria-labelledby="rules-title" className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 rounded-3xl border border-accent/60 bg-accent/20 p-5 md:p-6">
        <h2 id="rules-title" className="flex items-center gap-2 text-lg font-bold">
          <Info className="size-5 text-accent-foreground" aria-hidden="true" />
          Zalog qanday ishlaydi?
        </h2>
        <ol className="flex flex-col gap-2.5">
          {rules.map((rule, i) => (
            <li key={rule} className="flex gap-3 text-sm leading-relaxed">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-card text-xs font-bold text-primary">
                {i + 1}
              </span>
              <span className="pt-0.5">{rule}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className="px-1 text-sm leading-relaxed text-muted-foreground tabular-nums">
        {`Masalan: taomlar ${formatNumber(food)} + xizmat ${servicePct}% = ${formatNumber(bill)}. Zalog ${formatNumber(deposit)}. Restoranda to'laysiz: ${formatNumber(toPay)} so'm.`}
      </p>
    </section>
  )
}

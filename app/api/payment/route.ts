import { calcDeposit, getTableType, validateBookingRequest, type BookingRequest } from '@/lib/booking'
import { currentUser, guestKey } from '@/lib/session'
import { isFree, newBookingId, sameRequest, withDb, type StoredBooking } from '@/lib/store'

type PaymentBody = {
  booking: BookingRequest
  holdId: string
  name: string
  phone: string
  method: 'click' | 'payme' | 'card'
  card?: { mode: 'new' | 'saved'; number?: string; expiry?: string }
}

function formatPhone(digits: string) {
  const d = digits.slice(3)
  return `+998 ${d.slice(0, 2)} ${d.slice(2, 5)}-${d.slice(5, 7)}-${d.slice(7, 9)}`
}

export async function POST(request: Request) {
  let body: PaymentBody
  try {
    body = await request.json()
  } catch {
    return Response.json({ success: false })
  }

  // To'lov tizimi demo: haqiqiy pul yechilmaydi, faqat tekshiruv kechikishi.
  await new Promise((resolve) => setTimeout(resolve, 800))

  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 80) : ''
  const phoneDigits = typeof body.phone === 'string' ? body.phone.replace(/\D/g, '') : ''
  if (!validateBookingRequest(body.booking) || name.length < 2 || phoneDigits.length !== 12 || !phoneDigits.startsWith('998')) {
    return Response.json({ success: false })
  }
  if (!['click', 'payme', 'card'].includes(body.method)) return Response.json({ success: false })
  if (body.method === 'card' && body.card?.mode === 'new') {
    const digits = (body.card.number ?? '').replace(/\D/g, '')
    if (digits.length !== 16 || !/^\d{2}\/\d{2}$/.test(body.card.expiry ?? '') || digits.endsWith('0002')) {
      return Response.json({ success: false })
    }
  }

  const owner = await guestKey()
  const user = await currentUser()
  const booking = await withDb((db) => {
    const hold = db.holds.find((h) => h.id === body.holdId && h.owner === owner)
    if (!owner || !hold || !sameRequest(hold, body.booking) || !isFree(db, hold, owner)) return null
    const b: StoredBooking = {
      tableTypeId: hold.tableTypeId,
      tables: hold.tables,
      date: hold.date,
      start: hold.start,
      duration: hold.duration,
      guests: hold.guests,
      id: newBookingId(db),
      name,
      phone: formatPhone(phoneDigits),
      deposit: calcDeposit(hold.guests, hold.duration),
      servicePct: getTableType(hold.tableTypeId).servicePct,
      createdAt: Date.now(),
      status: 'CONFIRMED',
      userId: user?.id ?? null,
      guestKey: owner,
      method: body.method,
    }
    db.bookings.push(b)
    db.holds = db.holds.filter((h) => h.id !== hold.id)
    return b
  }, true)

  if (!booking) return Response.json({ success: false })
  return Response.json({ success: true, bookingId: booking.id, deposit: booking.deposit, booking })
}

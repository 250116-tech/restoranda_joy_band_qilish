import crypto from 'node:crypto'
import { HOLD_MINUTES, validateBookingRequest, type BookingRequest } from '@/lib/booking'
import { guestKey } from '@/lib/session'
import { isFree, withDb } from '@/lib/store'

export async function POST(request: Request) {
  let body: BookingRequest
  try {
    body = await request.json()
  } catch {
    return Response.json({ available: false })
  }
  if (!validateBookingRequest(body)) return Response.json({ available: false })

  const req: BookingRequest = {
    tableTypeId: body.tableTypeId,
    tables: body.tables,
    date: body.date,
    start: body.start,
    duration: body.duration,
    guests: body.guests,
  }
  const owner = (await guestKey(true)) as string
  const hold = await withDb((db) => {
    if (!isFree(db, req, owner)) return null
    // Bitta brauzer bir vaqtda faqat bitta joyni ushlab turadi.
    db.holds = db.holds.filter((h) => h.owner !== owner)
    const h = { ...req, id: crypto.randomUUID(), owner, expiresAt: Date.now() + HOLD_MINUTES * 60 * 1000 }
    db.holds.push(h)
    return h
  }, true)

  if (!hold) return Response.json({ available: false })
  return Response.json({ available: true, holdId: hold.id, holdExpiresAt: hold.expiresAt })
}

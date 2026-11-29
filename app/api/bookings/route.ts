import { NextResponse } from 'next/server'
import { getBookingEnd } from '@/lib/booking'
import { currentUser, guestKey } from '@/lib/session'
import { withDb, type StoredBooking } from '@/lib/store'

const view = ({ userId, guestKey, ...b }: StoredBooking) => b

/** Foydalanuvchi o'z bronlarini ko'radi; admin ?all=1 bilan hammasini. */
export async function GET(request: Request) {
  const user = await currentUser()
  const owner = await guestKey()
  const all = new URL(request.url).searchParams.get('all') === '1'
  if (all && user?.role !== 'ADMIN') return NextResponse.json({ error: 'Ruxsat yo‘q' }, { status: 403 })
  const bookings = await withDb((db) =>
    db.bookings
      .filter((b) => all || (user && b.userId === user.id) || (owner && b.guestKey === owner))
      .sort((a, b) => b.createdAt - a.createdAt)
      .map(view),
  )
  return NextResponse.json({ bookings })
}

export async function DELETE(request: Request) {
  const id = new URL(request.url).searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'Bron ID ko‘rsatilmagan' }, { status: 400 })
  const user = await currentUser()
  const owner = await guestKey()
  const isAdmin = user?.role === 'ADMIN'
  const result = await withDb((db) => {
    const b = db.bookings.find((x) => x.id === id)
    if (!b) return 404
    const mine = (user && b.userId === user.id) || (owner && b.guestKey === owner)
    if (!mine && !isAdmin) return 403
    if (b.status === 'CANCELLED') return 200
    if (!isAdmin && getBookingEnd(b).getTime() < Date.now()) return 409
    b.status = 'CANCELLED'
    return 200
  }, true)
  if (result === 404) return NextResponse.json({ error: 'Bron topilmadi' }, { status: 404 })
  if (result === 403) return NextResponse.json({ error: 'Bu bronni bekor qilishga ruxsat yo‘q' }, { status: 403 })
  if (result === 409) return NextResponse.json({ error: 'O‘tib ketgan bronni bekor qilib bo‘lmaydi' }, { status: 409 })
  return NextResponse.json({ message: 'Bron bekor qilindi', id })
}

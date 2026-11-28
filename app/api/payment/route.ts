import { calcDeposit, validateBookingRequest, type BookingRequest } from '@/lib/booking'

type PaymentBody = {
  booking: BookingRequest
  holdExpiresAt: number
  name: string
  phone: string
  method: 'click' | 'payme' | 'card'
  card?: { mode: 'new' | 'saved'; number?: string; expiry?: string }
}

export async function POST(request: Request) {
  let body: PaymentBody
  try {
    body = await request.json()
  } catch {
    return Response.json({ success: false })
  }

  await new Promise((resolve) => setTimeout(resolve, 1400))

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const phoneDigits = typeof body.phone === 'string' ? body.phone.replace(/\D/g, '') : ''
  const holdValid = typeof body.holdExpiresAt === 'number' && body.holdExpiresAt > Date.now()

  if (!holdValid || !validateBookingRequest(body.booking) || name.length < 2 || phoneDigits.length !== 12) {
    return Response.json({ success: false })
  }

  if (!['click', 'payme', 'card'].includes(body.method)) {
    return Response.json({ success: false })
  }

  if (body.method === 'card' && body.card?.mode === 'new') {
    const digits = (body.card.number ?? '').replace(/\D/g, '')
    if (digits.length !== 16 || !/^\d{2}\/\d{2}$/.test(body.card.expiry ?? '') || digits.endsWith('0002')) {
      return Response.json({ success: false })
    }
  }

  return Response.json({
    success: true,
    bookingId: `NV-${Math.floor(100000 + Math.random() * 900000)}`,
    deposit: calcDeposit(body.booking.guests, body.booking.duration),
  })
}

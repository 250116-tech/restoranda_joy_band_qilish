import { HOLD_MINUTES, validateBookingRequest, type BookingRequest } from '@/lib/booking'

function hash(input: string) {
  let h = 0
  for (let i = 0; i < input.length; i++) {
    h = (h * 31 + input.charCodeAt(i)) | 0
  }
  return Math.abs(h)
}

function isSlotFree(req: BookingRequest) {
  const key = `${req.tables.join('-')}|${req.date}|${req.start}|${req.duration}`
  return hash(key) % 4 !== 0
}

export async function POST(request: Request) {
  let body: BookingRequest
  try {
    body = await request.json()
  } catch {
    return Response.json({ available: false })
  }

  await new Promise((resolve) => setTimeout(resolve, 900))

  if (!validateBookingRequest(body) || !isSlotFree(body)) {
    return Response.json({ available: false })
  }

  return Response.json({
    available: true,
    holdExpiresAt: Date.now() + HOLD_MINUTES * 60 * 1000,
  })
}

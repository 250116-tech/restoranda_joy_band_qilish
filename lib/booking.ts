export type TableTypeId = '2' | '4' | '6' | '10'

export type TableType = {
  id: TableTypeId
  label: string
  seats: number
  range: [number, number]
  servicePct: number
  mergeable: boolean
}

export const TABLE_TYPES: TableType[] = [
  { id: '2', label: '2 kishilik', seats: 2, range: [1, 20], servicePct: 10, mergeable: false },
  { id: '4', label: '4 kishilik', seats: 4, range: [21, 40], servicePct: 12, mergeable: false },
  { id: '6', label: '6 kishilik', seats: 6, range: [41, 50], servicePct: 12, mergeable: false },
  { id: '10', label: '10 kishilik', seats: 10, range: [51, 60], servicePct: 15, mergeable: true },
]

export const DEPOSIT_PER_GUEST_HOUR = 50_000
export const OPEN_MINUTES = 10 * 60
export const CLOSE_MINUTES = 23 * 60
export const SLOT_STEP_MINUTES = 30
export const HOLD_MINUTES = 10
export const MAX_MERGE = 4

export function getTableType(id: TableTypeId): TableType {
  return TABLE_TYPES.find((t) => t.id === id) ?? TABLE_TYPES[0]
}

export function getCapacity(type: TableType, mergeCount: number) {
  return type.mergeable ? type.seats * mergeCount : type.seats
}

export function getAdjacentTables(type: TableType, start: number, count: number) {
  const [, max] = type.range
  const first = Math.max(type.range[0], Math.min(start, max - count + 1))
  return Array.from({ length: count }, (_, i) => first + i)
}

export function calcDeposit(guests: number, hours: number) {
  return DEPOSIT_PER_GUEST_HOUR * guests * hours
}

export function formatSom(value: number) {
  const grouped = Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')
  return `${grouped}\u00A0so'm`
}

export function formatNumber(value: number) {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')
}

export function minutesToTime(total: number) {
  const h = Math.floor(total / 60)
  const m = total % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

export function timeToMinutes(time: string) {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

export function getEndTime(start: string, hours: number) {
  return minutesToTime(timeToMinutes(start) + hours * 60)
}

export function getMaxDuration(start: string) {
  return Math.floor((CLOSE_MINUTES - timeToMinutes(start)) / 60)
}

export function getTimeSlots() {
  const slots: string[] = []
  for (let t = OPEN_MINUTES; t + 60 <= CLOSE_MINUTES; t += SLOT_STEP_MINUTES) {
    slots.push(minutesToTime(t))
  }
  return slots
}

export const UZ_MONTHS = [
  'yanvar',
  'fevral',
  'mart',
  'aprel',
  'may',
  'iyun',
  'iyul',
  'avgust',
  'sentabr',
  'oktabr',
  'noyabr',
  'dekabr',
]

export const UZ_WEEKDAYS = [
  'yakshanba',
  'dushanba',
  'seshanba',
  'chorshanba',
  'payshanba',
  'juma',
  'shanba',
]

export function toIsoDate(date: Date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function fromIsoDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function formatDateShort(iso: string) {
  const date = fromIsoDate(iso)
  return `${date.getDate()}-${UZ_MONTHS[date.getMonth()]}`
}

export function formatDateLong(iso: string) {
  const date = fromIsoDate(iso)
  return `${date.getDate()}-${UZ_MONTHS[date.getMonth()]}, ${UZ_WEEKDAYS[date.getDay()]}`
}

export function formatTables(tables: number[]) {
  return tables.length > 1 ? `${tables.join(', ')}-stollar` : `${tables[0]}-stol`
}

export type BookingRequest = {
  tableTypeId: TableTypeId
  tables: number[]
  date: string
  start: string
  duration: number
  guests: number
}

export type Booking = BookingRequest & {
  id: string
  name: string
  phone: string
  deposit: number
  servicePct: number
  createdAt: number
  status?: 'CONFIRMED' | 'CANCELLED'
  method?: string
}

export function getBookingEnd(booking: Pick<Booking, 'date' | 'start' | 'duration'>) {
  const date = fromIsoDate(booking.date)
  const end = timeToMinutes(booking.start) + booking.duration * 60
  date.setHours(0, end, 0, 0)
  return date
}

export function validateBookingRequest(req: BookingRequest, now = new Date()) {
  const type = TABLE_TYPES.find((t) => t.id === req.tableTypeId)
  if (!type) return false
  if (!Array.isArray(req.tables) || req.tables.length < 1) return false
  if (req.tables.length > (type.mergeable ? MAX_MERGE : 1)) return false
  if (req.tables.some((n) => !Number.isInteger(n) || n < type.range[0] || n > type.range[1])) return false
  for (let i = 1; i < req.tables.length; i++) {
    if (req.tables[i] !== req.tables[i - 1] + 1) return false
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(req.date) || !getTimeSlots().includes(req.start)) return false
  if (!Number.isInteger(req.duration) || req.duration < 1 || req.duration > getMaxDuration(req.start)) return false
  const capacity = getCapacity(type, req.tables.length)
  if (!Number.isInteger(req.guests) || req.guests < 1 || req.guests > capacity) return false
  const startAt = fromIsoDate(req.date)
  startAt.setHours(0, timeToMinutes(req.start), 0, 0)
  if (startAt.getTime() < now.getTime()) return false
  return true
}

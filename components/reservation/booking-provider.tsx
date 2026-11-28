'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import {
  calcDeposit,
  getAdjacentTables,
  getCapacity,
  getTableType,
  toIsoDate,
  type Booking,
  type BookingRequest,
  type TableTypeId,
} from '@/lib/booking'

export type Screen = 'table' | 'schedule' | 'payment' | 'success' | 'main'
export type MainTab = 'home' | 'bookings' | 'menu'

export type Draft = {
  tableTypeId: TableTypeId | null
  mergeCount: number
  startTable: number | null
  date: string | null
  start: string | null
  duration: number
  guests: number
  holdExpiresAt: number | null
}

const EMPTY_DRAFT: Draft = {
  tableTypeId: null,
  mergeCount: 1,
  startTable: null,
  date: null,
  start: null,
  duration: 2,
  guests: 2,
  holdExpiresAt: null,
}

type BookingContextValue = {
  screen: Screen
  mainTab: MainTab
  draft: Draft
  bookings: Booking[]
  lastBooking: Booking | null
  tables: number[]
  capacity: number
  deposit: number
  goTo: (screen: Screen) => void
  openMain: (tab: MainTab) => void
  updateDraft: (patch: Partial<Draft>) => void
  startNewBooking: () => void
  toRequest: () => BookingRequest | null
  confirmBooking: (booking: Booking) => void
}

const BookingContext = createContext<BookingContextValue | null>(null)

function seedBookings(): Booking[] {
  const past = new Date()
  past.setDate(past.getDate() - 12)
  return [
    {
      id: 'NV-418205',
      tableTypeId: '4',
      tables: [27],
      date: toIsoDate(past),
      start: '19:00',
      duration: 2,
      guests: 4,
      name: 'Mehmon',
      phone: '+998 90 000-00-00',
      deposit: calcDeposit(4, 2),
      servicePct: 12,
      createdAt: past.getTime(),
    },
  ]
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [screen, setScreen] = useState<Screen>('table')
  const [mainTab, setMainTab] = useState<MainTab>('home')
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT)
  const [bookings, setBookings] = useState<Booking[]>(seedBookings)
  const [lastBookingId, setLastBookingId] = useState<string | null>(null)

  const type = draft.tableTypeId ? getTableType(draft.tableTypeId) : null
  const tables = useMemo(
    () => (type && draft.startTable ? getAdjacentTables(type, draft.startTable, type.mergeable ? draft.mergeCount : 1) : []),
    [type, draft.startTable, draft.mergeCount],
  )
  const capacity = type ? getCapacity(type, draft.mergeCount) : 0
  const deposit = calcDeposit(draft.guests, draft.duration)

  const goTo = useCallback((next: Screen) => {
    setScreen(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const openMain = useCallback(
    (tab: MainTab) => {
      setMainTab(tab)
      goTo('main')
    },
    [goTo],
  )

  const updateDraft = useCallback((patch: Partial<Draft>) => {
    setDraft((prev) => ({ ...prev, ...patch }))
  }, [])

  const startNewBooking = useCallback(() => {
    setDraft(EMPTY_DRAFT)
    goTo('table')
  }, [goTo])

  const toRequest = useCallback((): BookingRequest | null => {
    if (!draft.tableTypeId || !tables.length || !draft.date || !draft.start) return null
    return {
      tableTypeId: draft.tableTypeId,
      tables,
      date: draft.date,
      start: draft.start,
      duration: draft.duration,
      guests: draft.guests,
    }
  }, [draft, tables])

  const confirmBooking = useCallback((booking: Booking) => {
    setBookings((prev) => [booking, ...prev])
    setLastBookingId(booking.id)
    setDraft((prev) => ({ ...prev, holdExpiresAt: null }))
  }, [])

  const lastBooking = bookings.find((b) => b.id === lastBookingId) ?? null

  const value: BookingContextValue = {
    screen,
    mainTab,
    draft,
    bookings,
    lastBooking,
    tables,
    capacity,
    deposit,
    goTo,
    openMain,
    updateDraft,
    startNewBooking,
    toRequest,
    confirmBooking,
  }

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used within BookingProvider')
  return ctx
}

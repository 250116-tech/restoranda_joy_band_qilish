// Ilova sub-yo'lda (masalan /restoran) ishlaganda fetch va rasmlar manziliga qo'shiladi.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || ''

export const withBase = (path: string) => `${BASE_PATH}${path}`

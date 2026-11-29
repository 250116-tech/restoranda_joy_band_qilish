import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import { withBase } from '@/lib/base'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: "Navro'z restorani — Joy band qilish",
  description:
    "Navro'z restoranida stol band qiling: joy turini, sana va vaqtni tanlang, zalogni onlayn to'lang.",
  icons: {
    icon: [
      {
        url: withBase('/icon-light-32x32.png'),
        media: '(prefers-color-scheme: light)',
      },
      {
        url: withBase('/icon-dark-32x32.png'),
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: withBase('/icon.svg'),
        type: 'image/svg+xml',
      },
    ],
    apple: withBase('/apple-icon.png'),
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f6f1e6',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uz" className={manrope.variable}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}

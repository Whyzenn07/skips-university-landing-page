import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-plus-jakarta',
})

export const metadata: Metadata = {
  title: 'B. Tech CS Admissions Open 2026 | B. Tech College in Ahmedabad, Gujarat | SKIPS University',
  description: 'B.Tech in Computer Science & Information Technology at SKIPS University with IBM collaboration. Industry-aligned curriculum, experiential learning, and career-focused outcomes.',
  keywords: ['B.Tech CS', 'Computer Science', 'Information Technology', 'SKIPS University', 'Ahmedabad', 'IBM', 'Admissions 2026'],
  authors: [{ name: 'SKIPS University' }],
  icons: {
    icon: '/images/skips/favicon.png',
    shortcut: '/images/skips/favicon.png',
  },
  openGraph: {
    title: 'B. Tech CS Admissions Open 2026 | SKIPS University',
    description: 'B.Tech in Computer Science & IT with IBM collaboration at SKIPS University, Ahmedabad.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'SKIPS University',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'B. Tech CS Admissions Open 2026 | SKIPS University',
    description: 'B.Tech in Computer Science & IT with IBM collaboration at SKIPS University, Ahmedabad.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#004d6d',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
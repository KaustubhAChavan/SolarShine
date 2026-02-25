import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import FloatingWhatsApp from '@/components/floating-whatsapp'
import SocietyDealSidebar from '@/components/society-deal-sidebar'
import ScrollToTop from '@/components/scroll-to-top'
import ExitIntentNudge from '@/components/exit-intent-nudge'
import PageLoader from '@/components/page-loader'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'SolarShine - Professional Solar Panel Cleaning Services',
  description: 'Expert solar panel cleaning to maximize your system efficiency. Professional service with guaranteed results.',
  generator: 'v0.app',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: 'cover',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <PageLoader />
        <SocietyDealSidebar />
        <ScrollToTop />
        <ExitIntentNudge />
        {children}
        <FloatingWhatsApp />
        <Analytics />
      </body>
    </html>
  )
}

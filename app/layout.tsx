import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { InquiryModalProvider } from '@/components/medicine-inquiry-dialog'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Fair Care Medical & General Store | Jogeshwari West, Mumbai',
  description:
    'Fair Care Medical & General Store - Your trusted neighborhood pharmacy in Jogeshwari West, Mumbai. Genuine prescription medicines, OTC drugs, baby care, health supplements, and daily essentials open daily 8:00 AM to 2:00 AM.',
  icons: {
    icon: '/images/fair-care-logo.png',
    apple: '/images/fair-care-logo.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          <TooltipProvider delayDuration={150}>
            <InquiryModalProvider>
              {children}
              <Toaster richColors position="bottom-right" closeButton />
            </InquiryModalProvider>
          </TooltipProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}

import type { ReactNode } from 'react'
import { reducedBoot } from '../landing/reduced'
import { themeBoot } from '../landing/theme'
import '../styles/iransans.css'
import '../styles/global.css'

const boot = `(function(){${themeBoot}${reducedBoot}})()`

export const metadata = {
  title: 'جوروب | کل کسب‌وکارت روی یه سیستم',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" data-theme="dark" suppressHydrationWarning>
      <body className="loading" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        {children}
      </body>
    </html>
  )
}

import type { ReactNode } from 'react'
import '../styles/iransans.css'
import '../styles/global.css'

const boot = `(function () {
  var d = document.documentElement, t = null
  try { t = localStorage.getItem('jw-theme') } catch (e) {}
  d.dataset.theme = t || 'dark'
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches || location.search.indexOf('static') !== -1
  if (rm) {
    document.body.classList.remove('loading')
    d.classList.add('rm')
  }
})()`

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

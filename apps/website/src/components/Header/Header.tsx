import './Header.css'
import { IconButton, NavigationMenu } from '@joorweb/shared-ui'
import { useEffect, useState } from 'react'
import { navLinks } from '../../content/landing-document'
import { currentTheme, toggleTheme } from '../../landing/theme'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [light, setLight] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    setLight(currentTheme() === 'light')
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function onToggleTheme() {
    const next = toggleTheme()
    setLight(next === 'light')
    void import('../../landing/motion').then(({ refreshMotion }) => {
      refreshMotion()
    })
  }

  return (
    <header id="hdr" className={scrolled ? 'sc' : undefined}>
      <div className="wrap hrow">
        <a className="logo" href="#">
          <span className="lm">ج</span>جوروب
        </a>
        <NavigationMenu
          label="اصلی"
          open={open}
          items={navLinks.map(([href, label]) => ({
            href,
            label,
            onClick: () => setOpen(false),
          }))}
        />
        <div className="hact">
          <a className="btn glass" href="#ورود" onClick={(event) => event.preventDefault()}>ورود</a>
          <a className="btn neon" href="#cta">شروع رایگان</a>
          <button className="j5-theme" id="j5theme" type="button" aria-label="تغییر تم" title="تم روشن/تیره" onClick={onToggleTheme}>
            {light ? '🌙' : '☀️'}
          </button>
          <IconButton weight="tertiary" accessibleName="منو" icon="menu" onClick={() => setOpen((value) => !value)}>
            ☰
          </IconButton>
        </div>
      </div>
    </header>
  )
}

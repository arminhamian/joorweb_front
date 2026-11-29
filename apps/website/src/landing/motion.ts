import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { requestMigration } from './migrate'
import { isReduced } from './reduced'
import { bindTilt } from './tilt'

gsap.registerPlugin(ScrollTrigger)

let pageAlive = false
let stopCurrent: (() => void) | null = null
let refreshCurrent: (() => void) | null = null
let themeRefreshTimer = 0

/** Relayout after a theme change. No theme state lives here. */
export function refreshMotion(): void {
  const refresh = refreshCurrent
  if (!refresh) return
  window.clearTimeout(themeRefreshTimer)
  themeRefreshTimer = window.setTimeout(() => {
    if (refreshCurrent !== refresh) return
    refresh()
  }, 50)
}

/** Stops the running session: triggers, ticker, Lenis, and listeners. */
export function stopMotion(): void {
  pageAlive = false
  window.clearTimeout(themeRefreshTimer)
  const stop = stopCurrent
  stopCurrent = null
  stop?.()
}

/** One entry. A second call replaces the previous session. */
export function startMotion(): () => void {
  stopMotion()
  pageAlive = true
  stopCurrent = createSession()
  return stopMotion
}

function setFlow(progress: number): void {
  const index = Math.min(6, Math.floor(progress * 7))
  document.querySelectorAll('.j5-fs').forEach((scene, sceneIndex) => {
    scene.classList.toggle('on', sceneIndex === index)
  })
  document.querySelectorAll('#j5steps li').forEach((step, stepIndex) => {
    step.classList.toggle('on', stepIndex === index)
    step.classList.toggle('done', stepIndex < index)
  })
  const bar = document.getElementById('j5fbar')
  if (bar) bar.style.width = `${progress * 100}%`
}

function revealTimeline(): gsap.core.Timeline {
  const timeline = gsap.timeline()
  timeline
    .to('.j5-strike', { '--sk': '100%', duration: 0.6 })
    .to('#j5store', { scale: 0.5, opacity: 0, filter: 'blur(8px)', duration: 0.6 }, '+=0.1')
    .to('#j5core', { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.6)' }, '-=0.3')
    .fromTo('#j5beams path', { opacity: 0 }, { opacity: 0.7, stagger: 0.06, duration: 0.4 })
    .fromTo(
      '.j5-armn',
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, stagger: 0.08, duration: 0.5, ease: 'back.out(1.8)' },
      '<',
    )
    .to('#j5rcap', { opacity: 1, duration: 0.5 })
  return timeline
}

function createSession(): () => void {
  let disposed = false
  const reduced = isReduced()
  const cleanups: Array<() => void> = []
  const timers = new Set<number>()

  const later = (delay: number, fn: () => void) => {
    const id = window.setTimeout(() => {
      timers.delete(id)
      if (disposed) return
      fn()
    }, delay)
    timers.add(id)
  }

  const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
  const onPreference = () => {
    window.setTimeout(() => {
      if (!pageAlive || disposed) return
      if (isReduced() === reduced) return
      startMotion()
    }, 0)
  }
  preference.addEventListener('change', onPreference)
  cleanups.push(() => preference.removeEventListener('change', onPreference))

  if (reduced) document.documentElement.classList.add('rm')
  else document.documentElement.classList.remove('rm')

  const thread = document.getElementById('u-thread') as SVGSVGElement | null
  const threadBase = document.getElementById('u-tbase')
  const threadLine = document.getElementById('u-tline') as SVGPathElement | null
  const threadDot = document.getElementById('u-tdot')
  let threadLength = 0

  const drawThread = () => {
    if (!threadLine || !threadDot || !threadLength) return
    if (reduced) {
      threadLine.style.strokeDashoffset = '0'
      threadDot.style.display = 'none'
      return
    }
    const targetY = window.scrollY + window.innerHeight * 0.62
    let low = 0
    let high = threadLength
    for (let step = 0; step < 22; step += 1) {
      const mid = (low + high) / 2
      if (threadLine.getPointAtLength(mid).y < targetY) low = mid
      else high = mid
    }
    threadLine.style.strokeDashoffset = String(threadLength - low)
    const point = threadLine.getPointAtLength(low)
    threadDot.setAttribute('cx', String(point.x))
    threadDot.setAttribute('cy', String(point.y))
    threadDot.style.opacity = low > 2 ? '1' : '0'
  }

  const collapseThread = () => {
    if (!thread) return
    thread.style.height = '0px'
    thread.setAttribute('height', '0')
  }

  const buildThread = () => {
    if (disposed) return
    if (!thread || !threadBase || !threadLine || !threadDot) return
    collapseThread()
    const sections = [...document.querySelectorAll('section')].filter(
      (section) => section.id !== 'j5-hero' && (section as HTMLElement).offsetHeight > 0,
    )
    const width = document.documentElement.clientWidth
    const hero = document.getElementById('j5-hero')
    const footer = document.querySelector('footer')
    if (!hero || !footer) return
    const height = Math.round(footer.getBoundingClientRect().bottom + window.scrollY)
    thread.setAttribute('width', String(width))
    thread.setAttribute('height', String(height))
    thread.style.height = `${height}px`
    const margin = window.innerWidth <= 1000 ? 10 : Math.max(24, (width - 1240) / 2 + 6)
    let y0 = hero.getBoundingClientRect().bottom + window.scrollY - 40
    let path = `M${width / 2} ${y0}`
    let previousX = width / 2
    let previousY = y0
    sections.forEach((section, index) => {
      const rect = section.getBoundingClientRect()
      const y = rect.top + window.scrollY + rect.height / 2
      const x = index % 2 ? margin : width - margin
      path += ` C ${previousX} ${(previousY + y) / 2}, ${x} ${(previousY + y) / 2}, ${x} ${y}`
      previousX = x
      previousY = y
    })
    const footerY = footer.getBoundingClientRect().top + window.scrollY
    path += ` C ${previousX} ${(previousY + footerY) / 2}, ${width / 2} ${(previousY + footerY) / 2}, ${width / 2} ${footerY}`
    threadBase.setAttribute('d', path)
    threadLine.setAttribute('d', path)
    threadLength = threadLine.getTotalLength()
    threadLine.style.strokeDasharray = String(threadLength)
    drawThread()
  }

  const refresh = () => {
    if (disposed) return
    if (reduced) buildThread()
    else ScrollTrigger.refresh()
  }
  refreshCurrent = refresh

  setFlow(0)
  bindTilt()
  window.addEventListener('scroll', drawThread, { passive: true })
  cleanups.push(() => window.removeEventListener('scroll', drawThread))

  let sizing = false
  let contentTimer = 0
  const contentObserver = new ResizeObserver(() => {
    if (disposed || sizing) return
    const footerEl = document.querySelector('footer')
    if (!footerEl || !thread) return
    const footerBottom = Math.round(footerEl.getBoundingClientRect().bottom + window.scrollY)
    const threadHeight = Number(thread.getAttribute('height') || 0)
    if (threadHeight > 0 && Math.abs(footerBottom - threadHeight) < 2) return
    window.clearTimeout(contentTimer)
    contentTimer = window.setTimeout(() => {
      if (disposed) return
      if (reduced) buildThread()
      else ScrollTrigger.refresh()
    }, 80)
  })
  contentObserver.observe(document.documentElement)
  cleanups.push(() => {
    window.clearTimeout(contentTimer)
    contentObserver.disconnect()
  })

  const images = Array.from(document.images)
  const onImage = () => refresh()
  images.forEach((image) => {
    if (!image.complete) image.addEventListener('load', onImage)
  })
  cleanups.push(() => {
    images.forEach((image) => image.removeEventListener('load', onImage))
  })

  const fontsReady = document.fonts?.ready
  if (fontsReady) void fontsReady.then(() => refresh())

  const finish = () => {
    disposed = true
    if (refreshCurrent === refresh) refreshCurrent = null
    timers.forEach((id) => window.clearTimeout(id))
    timers.clear()
    cleanups.forEach((fn) => fn())
  }

  if (reduced) {
    const onResize = () => buildThread()
    window.addEventListener('resize', onResize)
    cleanups.push(() => window.removeEventListener('resize', onResize))
    document.querySelectorAll('.j5-fs').forEach((scene) => scene.classList.add('on'))
    document.querySelectorAll('.j5-g').forEach((panel) => panel.classList.add('on'))
    document.querySelectorAll<SVGPathElement>('#j5beams path').forEach((beam) => {
      beam.style.opacity = '0.7'
    })
    later(300, buildThread)
    window.addEventListener('load', buildThread)
    cleanups.push(() => window.removeEventListener('load', buildThread))
    return finish
  }

  const context = gsap.context(() => {
    const media = gsap.matchMedia()
    media.add('(min-width: 1001px)', () => {
      const reveal = revealTimeline()
      reveal.pause(0)
      setFlow(0)
      ScrollTrigger.create({
        trigger: '#j5-reveal',
        start: 'top top',
        end: '+=1100',
        pin: '.j5-rpin',
        scrub: 1,
        animation: reveal,
      })
      ScrollTrigger.create({
        trigger: '#j5-flow',
        start: 'top top',
        end: '+=2600',
        pin: '.j5-fpin',
        scrub: true,
        onUpdate: (self) => setFlow(self.progress),
      })
    })
    media.add('(max-width: 1000px)', () => {
      const reveal = revealTimeline()
      ScrollTrigger.create({
        trigger: '#j5hub',
        start: 'top 70%',
        once: true,
        onEnter: () => reveal.play(),
      })
      document.querySelectorAll('.j5-fs').forEach((scene) => scene.classList.add('on'))
      return () => {
        document.querySelectorAll('.j5-fs').forEach((scene) => scene.classList.remove('on'))
      }
    })

    gsap.fromTo('#hdr', { y: -80, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: 0.3, clearProps: 'transform,opacity' })
    gsap.fromTo(
      '.hr',
      { y: 50, opacity: 0, filter: 'blur(8px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', stagger: 0.1, duration: 1.1, ease: 'power4.out', delay: 0.15, clearProps: 'filter' },
    )
    gsap.to('.x-aurora', {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: { trigger: '#j5-hero', start: 'top top', end: 'bottom top', scrub: true },
    })
    document.querySelectorAll('.rv').forEach((element) => {
      gsap.fromTo(
        element,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 88%' } },
      )
    })
    ScrollTrigger.create({
      trigger: '#udrop',
      start: 'top 65%',
      once: true,
      onEnter: () => later(900, () => requestMigration()),
    })
    ;['.j5-arm', '.j5-badges .jw-badge', '.j5-cogs', '.u-drop,.u-calc', '.u-wc'].forEach((selector) => {
      const trigger = document.querySelector(selector.split(',')[0] ?? selector)
      gsap.from(selector, {
        y: 50,
        opacity: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger, start: 'top 88%' },
      })
    })
    gsap.from('.u-wpanel', {
      rotateX: 18,
      y: 60,
      opacity: 0,
      transformPerspective: 1200,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.u-wpanel', start: 'top 85%' },
    })
  })

  const lenis = new Lenis({ lerp: 0.09, smoothWheel: true })
  const onLenisScroll = () => ScrollTrigger.update()
  lenis.on('scroll', onLenisScroll)
  const tick = (time: number) => {
    lenis.raf(time * 1000)
  }
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  const onAnchorClick = (event: MouseEvent) => {
    const anchor = (event.target as Element | null)?.closest('a[href^="#"]')
    if (!(anchor instanceof HTMLAnchorElement)) return
    const href = anchor.getAttribute('href')
    if (!href || href.length <= 1) return
    const target = document.querySelector(href)
    if (!(target instanceof HTMLElement)) return
    event.preventDefault()
    lenis.scrollTo(target, { offset: -70 })
  }
  document.addEventListener('click', onAnchorClick)

  let refreshing = false
  const onRefreshInit = () => {
    sizing = true
    collapseThread()
  }
  const onRefresh = () => {
    if (disposed || refreshing) return
    refreshing = true
    sizing = true
    buildThread()
    lenis.resize()
    sizing = false
    refreshing = false
  }
  ScrollTrigger.addEventListener('refreshInit', onRefreshInit)
  ScrollTrigger.addEventListener('refresh', onRefresh)

  const onResize = () => {
    lenis.resize()
  }
  window.addEventListener('resize', onResize)

  later(200, () => ScrollTrigger.refresh())
  const onLoad = () => refresh()
  if (document.readyState === 'complete') onLoad()
  else {
    window.addEventListener('load', onLoad)
    cleanups.push(() => window.removeEventListener('load', onLoad))
  }

  cleanups.push(() => {
    document.removeEventListener('click', onAnchorClick)
    window.removeEventListener('resize', onResize)
    ScrollTrigger.removeEventListener('refreshInit', onRefreshInit)
    ScrollTrigger.removeEventListener('refresh', onRefresh)
    gsap.ticker.remove(tick)
    lenis.off('scroll', onLenisScroll)
    lenis.destroy()
    context.revert()
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    collapseThread()
    if (thread) {
      thread.style.height = ''
      thread.removeAttribute('height')
      thread.removeAttribute('width')
    }
  })

  return finish
}

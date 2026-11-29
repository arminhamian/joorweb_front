'use client'

import { useEffect, useState, type ComponentType } from 'react'
import { landingSectionOrder, type LandingSectionId } from '../content/landing-document'
import { Arms } from './Arms/Arms'
import { Cta } from './Cta/Cta'
import { Faq } from './Faq/Faq'
import { Flow } from './Flow/Flow'
import { Footer } from './Footer/Footer'
import { Glow } from './Glow/Glow'
import { Grow } from './Grow/Grow'
import { Header } from './Header/Header'
import { Hero } from './Hero/Hero'
import { Migration } from './Migration/Migration'
import { Preloader } from './Preloader/Preloader'
import { Pricing } from './Pricing/Pricing'
import { Reveal } from './Reveal/Reveal'
import { Standards } from './Standards/Standards'
import { Thread } from './Thread/Thread'
import { WhiteLabel } from './WhiteLabel/WhiteLabel'

const sectionView: Record<Exclude<LandingSectionId, 'preloader' | 'hero'>, ComponentType> = {
  glow: Glow,
  header: Header,
  thread: Thread,
  reveal: Reveal,
  flow: Flow,
  arms: Arms,
  standards: Standards,
  grow: Grow,
  migration: Migration,
  'white-label': WhiteLabel,
  pricing: Pricing,
  faq: Faq,
  cta: Cta,
  footer: Footer,
}

export function LandingPage() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!ready) return
    let stop = () => {}
    let cancel = false
    void import('../landing/motion').then(({ startMotion, stopMotion }) => {
      if (cancel) return
      startMotion()
      stop = stopMotion
    })
    return () => {
      cancel = true
      stop()
    }
  }, [ready])

  return (
    <>
      {landingSectionOrder.map((id) => {
        if (id === 'preloader') {
          return ready ? null : <Preloader key={id} onDone={() => setReady(true)} />
        }
        if (id === 'hero') return <Hero key={id} active={ready} />
        const View = sectionView[id]
        return <View key={id} />
      })}
    </>
  )
}

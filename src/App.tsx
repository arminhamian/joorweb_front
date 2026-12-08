import { useEffect, useState } from 'react'
import { BrowserRouter, useLocation, useNavigate } from 'react-router-dom'
import { Preloader } from './components/Preloader/Preloader'
import { Glow } from './components/Glow/Glow'
import { Header } from './components/Header/Header'
import { Thread } from './components/Thread/Thread'
import { Hero } from './components/Hero/Hero'
import { Reveal } from './components/Reveal/Reveal'
import { Flow } from './components/Flow/Flow'
import { Arms } from './components/Arms/Arms'
import { Standards } from './components/Standards/Standards'
import { Grow } from './components/Grow/Grow'
import { Migration } from './components/Migration/Migration'
import { WhiteLabel } from './components/WhiteLabel/WhiteLabel'
import { Pricing } from './components/Pricing/Pricing'
import { Faq } from './components/Faq/Faq'
import { Cta } from './components/Cta/Cta'
import { Footer } from './components/Footer/Footer'
import { startMotion } from './landing/motion'
import { SamplePanelScreen, samplePanelRequested } from './platform-panel/samplePanel'
import { isReduced } from './landing/reduced'
import { PanelRoutes } from './platform-panel/panelAppRoutes.tsx'

export default function App() {
  return (
    <BrowserRouter>
      <AppSwitch />
    </BrowserRouter>
  )
}

function AppSwitch() {
  const location = useLocation()
  const sample = samplePanelRequested(
    `http://localhost${location.pathname}${location.search}`,
    Boolean(import.meta.env?.DEV),
  )
  if (sample) return <SamplePanelScreen />
  return <PanelRoutes landing={<Landing />} />
}

function Landing() {
  const navigate = useNavigate()
  const [ready, setReady] = useState(() => isReduced())
  useEffect(() => {
    if (!ready) return
    return startMotion()
  }, [ready])
  return (
    <>
      {ready ? null : <Preloader onDone={() => setReady(true)} />}
      <Glow />
      <Header onLogin={() => navigate('/login')} />
      <Thread />
      <Hero active={ready} />
      <Reveal />
      <Flow />
      <Arms />
      <Standards />
      <Grow />
      <Migration />
      <WhiteLabel />
      <Pricing />
      <Faq />
      <Cta />
      <Footer />
    </>
  )
}

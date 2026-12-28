import { useEffect } from 'react'
import { Navbar } from '../Navbar'
import { OsDetails } from '../OsPage'
import { macDemo, SandboxSection } from '../Sandbox'
import { facts, macCopy, macDetails } from './macData'
import { MacApps } from './MacApps'
import { MacBoard } from './MacBoard'
import { MacHero } from './MacHero'
import { MacStory } from './MacStory'
import './Mac.css'

/** Layout idea from Stubwork: https://21st.dev/@lavidarossi.bv/templates/stubwork. All code and drawings are our own. */
export function MacPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
    const previousTitle = document.title
    document.title = `${macCopy.title} | Shellter`
    return () => { document.title = previousTitle }
  }, [])

  return (
    <>
      <Navbar />
      <main className="ospage mac">
        <MacHero />
        <ul className="mac-facts">
          {facts.map(({ value, text }) => <li key={text}><strong>{value}</strong><p>{text}</p></li>)}
        </ul>
        <MacStory />
        <MacBoard />
        <SandboxSection demo={macDemo} />
        <OsDetails content={macDetails} apps={<MacApps />} />
      </main>
    </>
  )
}

import { useEffect } from 'react'
import { Navbar } from '../Navbar'
import { OsDetails } from '../OsPage'
import { linuxCopy, linuxDetails } from './linuxData'
import { LinuxHero } from './LinuxHero'
import { LinuxTerminal } from './LinuxTerminal'
import './Linux.css'

export function LinuxPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
    const previousTitle = document.title
    document.title = `${linuxCopy.title} | Shellter`
    return () => { document.title = previousTitle }
  }, [])

  return (
    <>
      <Navbar />
      <main className="ospage linux">
        <LinuxHero />
        <LinuxTerminal />
        <OsDetails content={linuxDetails} />
      </main>
    </>
  )
}

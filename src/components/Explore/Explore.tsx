import { useId, type ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import windowsDesktop from '../../assets/images/windows/windows-11.webp'
import { Flag } from '../Regions/Flag'
import { AppIcon } from '../ShellStore/AppIcon'
import { exploreApps, exploreCopy, exploreRegions } from './exploreData'
import './Explore.css'

interface ExploreCardProps {
  copy: { title: string; description: string; action: string; href: string }
  children: ReactNode
}

function ExploreCard({ copy: { title, description, action, href }, children }: ExploreCardProps) {
  return (
    <li>
      <Link className="explore-card" to={href} onClick={() => window.scrollTo(0, 0)}>
        <h3>{title}</h3>
        <p>{description}</p>
        <span className="explore-action">{action}<ArrowRight size={16} aria-hidden="true" /></span>
        {children}
      </Link>
    </li>
  )
}

export function Explore() {
  const id = useId()

  return (
    <section className="explore" aria-labelledby={id}>
      <h2 id={id}>{exploreCopy.heading}</h2>
      <p className="explore-intro">{exploreCopy.description}</p>
      <ul className="explore-cards">
        <ExploreCard copy={exploreCopy.windows}>
          <img className="explore-desktop" src={windowsDesktop} alt="" width={960} height={540} loading="lazy" decoding="async" />
        </ExploreCard>
        <ExploreCard copy={exploreCopy.store}>
          <span className="explore-apps">
            {exploreApps.map((app) => <AppIcon key={app.id} app={app} />)}
          </span>
        </ExploreCard>
        <ExploreCard copy={exploreCopy.regions}>
          <span className="explore-regions" aria-hidden="true">
            {exploreRegions.map(({ id: region, city, country }) => <span key={region}><Flag country={country} />{city}</span>)}
          </span>
        </ExploreCard>
      </ul>
    </section>
  )
}

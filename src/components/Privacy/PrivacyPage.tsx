import { Navbar } from '../Navbar'
import { PolicyText } from './PolicyText'
import { policy, privacyCopy as copy } from './privacyData'
import { RecordStage } from './RecordStage'
import './Privacy.css'

export function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="privacy">
        <header className="privacy-intro">
          <h1>{copy.title} <span>{copy.titleEnd}</span></h1>
          <p>{copy.description}</p>
        </header>
        <RecordStage />
        <PolicyText pageTitle="Privacy" heading={copy.policy} intro={`${copy.policyIntro} ${copy.updated}.`} sections={policy} action={copy.ask} />
      </main>
    </>
  )
}

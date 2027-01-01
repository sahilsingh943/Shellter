import { Navbar } from '../Navbar'
import { PolicyText } from '../Privacy'
import { Agreement } from './Agreement'
import { terms, termsCopy as copy } from './termsData'
import './Terms.css'

export function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="privacy terms">
        <header className="privacy-intro">
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
        </header>
        <Agreement />
        <PolicyText pageTitle="Terms of Service" heading={copy.terms} intro={copy.termsIntro} sections={terms} action={copy.ask} />
      </main>
    </>
  )
}

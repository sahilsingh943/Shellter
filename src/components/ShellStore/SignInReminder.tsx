import { useId } from 'react'
import { LockKeyhole } from 'lucide-react'
import { Link } from 'react-router-dom'
import { signInCopy } from './storeData'

/** Shown in place of My Apps; the desktop behind it is empty, so it gives away nothing. */
export function SignInReminder({ waiting }: { waiting: number }) {
  const id = useId()

  return (
    <section className="store-gate store-desktop" data-system="shellter" aria-labelledby={id}>
      <div className="store-gate-tiles" aria-hidden="true">
        {Array.from({ length: 40 }, (_, index) => <span key={index} />)}
      </div>
      <div className="store-gate-card">
        <LockKeyhole size={24} strokeWidth={1.6} aria-hidden="true" />
        <h2 id={id}>{signInCopy.heading}</h2>
        <p>{signInCopy.description}</p>
        {waiting > 0 && <p>{waiting === 1 ? '1 app you picked is' : `${waiting} apps you picked are`} waiting for you.</p>}
        <div className="store-gate-actions">
          <Link className="store-action" to="/sign-in">{signInCopy.signIn}</Link>
          <Link className="store-action" data-secondary="true" to="/sign-up">{signInCopy.signUp}</Link>
        </div>
        <Link className="store-gate-back" to="/shell-store">{signInCopy.back}</Link>
      </div>
    </section>
  )
}

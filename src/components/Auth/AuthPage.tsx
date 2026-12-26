import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { Eye, EyeOff, LockKeyhole, Mail, User } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useSession } from '../ShellStore/useSession'
import { authCopy, minPasswordLength, socialProviders, type AuthMode } from './authData'
import { AuthField } from './AuthField'
import { AuthShowcase } from './AuthShowcase'
import './Auth.css'

export function AuthPage({ mode }: { mode: AuthMode }) {
  const id = useId()
  const navigate = useNavigate()
  const { signedIn, togglePreview } = useSession()
  const heading = useRef<HTMLHeadingElement>(null)
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [notice, setNotice] = useState('')
  const copy = authCopy[mode]
  const isSignUp = mode === 'sign-up'
  const PasswordIcon = passwordVisible ? EyeOff : Eye

  useEffect(() => {
    const previousTitle = document.title
    document.title = `${copy.action} | Shellter`
    // Route changes drop focus; move it to the new page for keyboard and screen reader users.
    heading.current?.focus()
    return () => { document.title = previousTitle }
  }, [copy.action])

  // shortcut: no request is made, replace with real auth calls once a backend exists.
  function showUnavailable(feature: string) {
    setNotice(`${feature} is not available yet. Nothing was sent or saved.`)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // shortcut: any input opens the dashboard preview in `npm run dev`; nothing is checked, so this must never reach a build.
    if (import.meta.env.DEV) {
      if (!signedIn) togglePreview()
      navigate('/dashboard')
      return
    }
    showUnavailable(isSignUp ? 'Account creation' : 'Sign in')
  }

  return (
    <main className="auth-page grid min-h-svh place-items-center bg-(--muted) p-4 md:p-8">
      <div className="grid w-full max-w-[1200px] overflow-hidden rounded-(--radius-card) border border-(--card-border) bg-white md:min-h-[min(674px,calc(100svh-4rem))] md:grid-cols-[46.3fr_53.7fr]">
        <AuthShowcase />
        <section className="flex min-w-0 flex-col justify-center px-6 py-8 md:px-[clamp(2rem,4.4vw,3.375rem)] md:py-10" aria-labelledby={id}>
          <h1 ref={heading} id={id} tabIndex={-1} className="text-[clamp(1.875rem,3.4vw,2.75rem)] leading-[1.3] font-[430] tracking-[-0.03em] text-(--foreground)">
            {copy.title}
          </h1>
          <p className="mt-1.5 text-base text-(--muted-foreground)">{copy.description}</p>
          <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-x-4 gap-y-3">
            {socialProviders.map(({ name, icon: Icon }) => (
              <button
                key={name}
                type="button"
                className="flex h-11 cursor-pointer items-center justify-center gap-3 rounded-(--radius-control) border border-(--control-border) bg-white text-base font-medium text-(--foreground) transition-colors hover:bg-(--muted) motion-reduce:transition-none"
                onClick={() => showUnavailable(`${name} sign in`)}
              >
                <Icon size={20} aria-hidden="true" />
                Continue with {name}
              </button>
            ))}
          </div>
          <div className="my-5 flex items-center gap-6 text-sm text-(--muted-foreground) before:h-px before:flex-1 before:bg-(--border) after:h-px after:flex-1 after:bg-(--border)">
            OR
          </div>
          <form className="grid gap-4" onSubmit={handleSubmit}>
            {isSignUp && (
              <AuthField label="Name" icon={User} name="name" autoComplete="name" placeholder="Enter your name" pattern=".*\S.*" title="Enter your name" required />
            )}
            <AuthField label="Email" icon={Mail} name="email" type="email" autoComplete="email" placeholder="Enter your email address" required />
            <AuthField
              label="Password"
              icon={LockKeyhole}
              name="password"
              type={passwordVisible ? 'text' : 'password'}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              placeholder={isSignUp ? 'Create a password' : 'Enter your password'}
              minLength={isSignUp ? minPasswordLength : undefined}
              hint={isSignUp ? `At least ${minPasswordLength} characters.` : undefined}
              required
              labelAction={!isSignUp && (
                <button type="button" className="cursor-pointer rounded text-(--muted-foreground) hover:text-(--foreground)" onClick={() => showUnavailable('Password reset')}>
                  Forgot<span className="sr-only"> password</span>?
                </button>
              )}
              inputAction={
                <button
                  type="button"
                  className="absolute top-0.5 right-1.5 grid size-10 cursor-pointer place-items-center rounded-lg text-(--muted-foreground) hover:text-(--foreground)"
                  aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                  onClick={() => setPasswordVisible((current) => !current)}
                >
                  <PasswordIcon size={20} strokeWidth={1.8} aria-hidden="true" />
                </button>
              }
            />
            <button type="submit" className="mt-4 h-11 cursor-pointer rounded-(--radius-control) bg-(--primary) text-base font-medium text-(--primary-foreground) transition-colors hover:bg-(--primary-hover) motion-reduce:transition-none">
              {copy.action}
            </button>
          </form>
          <p className="mt-3 text-center text-sm text-(--muted-foreground) empty:mt-0" role="status">{notice}</p>
          <p className="mt-5 text-center text-sm text-(--muted-foreground)">
            {copy.switchPrompt}{' '}
            <Link className="rounded font-medium text-(--foreground) underline-offset-4 hover:underline" to={copy.switchHref}>{copy.switchLabel}</Link>
          </p>
        </section>
      </div>
    </main>
  )
}

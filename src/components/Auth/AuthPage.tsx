import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { Eye, EyeOff, LockKeyhole, Mail, User } from 'lucide-react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { authCopy, emailSentCopy, linkErrors, minPasswordLength, socialProviders, type AuthMode, type SocialProvider } from './authData'
import { AuthField } from './AuthField'
import { AuthShowcase } from './AuthShowcase'
import { ResendButton } from './ResendButton'
import { sendEmail, signInWith, submitAuth, useSession } from './useSession'
import './Auth.css'

export function AuthPage({ mode }: { mode: AuthMode }) {
  const id = useId()
  const { user, loading } = useSession()
  const navigate = useNavigate()
  const { search, hash, state } = useLocation()
  const heading = useRef<HTMLHeadingElement>(null)
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [notice, setNotice] = useState('')
  const [sending, setSending] = useState(false)
  const [sentTo, setSentTo] = useState('')
  const copy = authCopy[mode]
  const sentMode = sentTo && (mode === 'sign-up' || mode === 'forgot-password') ? mode : null
  const sentCopy = sentMode && emailSentCopy[sentMode]
  const pageTitle = sentCopy ? emailSentCopy.title : copy.action
  const isSignUp = mode === 'sign-up'
  const isReset = mode === 'reset-password'
  const hasAccountForm = mode === 'sign-in' || isSignUp
  // The emailed link signs the visitor in; without that there is no account to change.
  const badResetLink = isReset && !loading && !user
  // Supabase sends people back here with the reason in the address when a link or a provider fails.
  const returnedError = /[?#&]error=/.test(search + hash) ? linkErrors.signIn : ''
  const PasswordIcon = passwordVisible ? EyeOff : Eye

  useEffect(() => {
    const previousTitle = document.title
    document.title = `${pageTitle} | Shellter`
    // Route changes drop focus; move it to the new page for keyboard and screen reader users.
    heading.current?.focus()
    return () => { document.title = previousTitle }
  }, [pageTitle])

  async function openProvider(provider: SocialProvider) {
    setNotice('')
    setNotice(await signInWith(provider))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setNotice('')
    setSending(true)
    const { error, emailSent } = await submitAuth(mode, form)
    setNotice(error)
    setSending(false)
    if (emailSent) setSentTo(String(form.get('email')).trim())
    if (isReset && !error) navigate('/dashboard')
  }

  async function resend() {
    if (!sentMode) return false
    setNotice('')
    const error = await sendEmail(sentMode, sentTo)
    setNotice(error || emailSentCopy.resent)
    return !error
  }

  if (user && !isReset) return <Navigate to={(state as { from?: string } | null)?.from ?? '/dashboard'} replace />

  return (
    <main className="auth-page grid min-h-svh place-items-center bg-(--muted) p-4 md:p-8">
      <div className="grid w-full max-w-[1200px] overflow-hidden rounded-(--radius-card) border border-(--card-border) bg-white md:min-h-[min(674px,calc(100svh-4rem))] md:grid-cols-[46.3fr_53.7fr]">
        <AuthShowcase />
        <section className="flex min-w-0 flex-col justify-center px-6 py-8 md:px-[clamp(2rem,4.4vw,3.375rem)] md:py-10" aria-labelledby={id}>
          <h1 ref={heading} id={id} tabIndex={-1} className="text-[clamp(1.875rem,3.4vw,2.75rem)] leading-[1.3] font-[430] tracking-[-0.03em] text-(--foreground)">
            {sentCopy ? emailSentCopy.title : copy.title}
          </h1>
          <p className="mt-1.5 text-base text-(--muted-foreground)">{sentCopy ? sentCopy.description : copy.description}</p>
          {sentCopy && (
            <>
              <p className="mt-6 flex items-center gap-3 rounded-(--radius-tile) border border-(--border) bg-(--muted) p-4 text-base font-medium text-(--foreground)">
                <Mail className="shrink-0" size={20} strokeWidth={1.8} aria-hidden="true" />
                <span className="min-w-0 break-words">{sentTo}</span>
              </p>
              <p className="mt-4 text-sm leading-[1.6] text-(--muted-foreground)">{sentCopy.hint}</p>
              <ResendButton onResend={resend} />
              <button
                type="button"
                className="mt-3 h-11 cursor-pointer rounded-(--radius-control) border border-(--control-border) bg-white text-base font-medium text-(--foreground) transition-colors hover:bg-(--muted) motion-reduce:transition-none"
                onClick={() => { setSentTo(''); setNotice('') }}
              >
                {emailSentCopy.back}
              </button>
            </>
          )}
          {!sentCopy && hasAccountForm && (
            <>
              <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-x-4 gap-y-3">
                {socialProviders.map((provider) => (
                  <button
                    key={provider.id}
                    type="button"
                    className="flex h-11 cursor-pointer items-center justify-center gap-3 rounded-(--radius-control) border border-(--control-border) bg-white text-base font-medium text-(--foreground) transition-colors hover:bg-(--muted) motion-reduce:transition-none"
                    onClick={() => openProvider(provider)}
                  >
                    <provider.icon size={20} aria-hidden="true" />
                    Continue with {provider.name}
                  </button>
                ))}
              </div>
              <div className="my-5 flex items-center gap-6 text-sm text-(--muted-foreground) before:h-px before:flex-1 before:bg-(--border) after:h-px after:flex-1 after:bg-(--border)">
                OR
              </div>
            </>
          )}
          {!sentCopy && <form className={`grid gap-4 ${hasAccountForm ? '' : 'mt-8'}`} onSubmit={handleSubmit}>
            {isSignUp && (
              <AuthField label="Name" icon={User} name="name" autoComplete="name" placeholder="Enter your name" pattern=".*\S.*" title="Enter your name" required />
            )}
            {!isReset && <AuthField label="Email" icon={Mail} name="email" type="email" autoComplete="email" placeholder="Enter your email address" required />}
            {mode !== 'forgot-password' && <AuthField
              label={isReset ? 'New password' : 'Password'}
              icon={LockKeyhole}
              name="password"
              type={passwordVisible ? 'text' : 'password'}
              autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'}
              placeholder={mode === 'sign-in' ? 'Enter your password' : 'Create a password'}
              minLength={mode === 'sign-in' ? undefined : minPasswordLength}
              hint={mode === 'sign-in' ? undefined : `At least ${minPasswordLength} characters.`}
              required
              labelAction={mode === 'sign-in' && (
                <Link state={state} className="rounded text-(--muted-foreground) hover:text-(--foreground)" to="/forgot-password">
                  Forgot<span className="sr-only"> password</span>?
                </Link>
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
            />}
            <button type="submit" disabled={sending || badResetLink} className="mt-4 h-11 cursor-pointer rounded-(--radius-control) bg-(--primary) text-base font-medium text-(--primary-foreground) transition-colors hover:bg-(--primary-hover) disabled:cursor-default disabled:opacity-60 motion-reduce:transition-none">
              {copy.action}
            </button>
            {isSignUp && <p className="text-center text-sm text-(--muted-foreground)">By creating an account you agree to our <Link className="underline underline-offset-3" to="/terms">terms</Link>. Our <Link className="underline underline-offset-3" to="/privacy">privacy policy</Link> says what we keep and why.</p>}
          </form>}
          <p className="mt-3 text-center text-sm text-(--muted-foreground) empty:mt-0" role="status">{notice || (badResetLink ? linkErrors.reset : returnedError)}</p>
          {!(isReset && user) && (
            <p className="mt-5 text-center text-sm text-(--muted-foreground)">
              {copy.switchPrompt}{' '}
              <Link state={state} className="rounded font-medium text-(--foreground) underline-offset-4 hover:underline" to={copy.switchHref}>{copy.switchLabel}</Link>
            </p>
          )}
        </section>
      </div>
    </main>
  )
}

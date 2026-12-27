import { useSyncExternalStore } from 'react'
import type { AuthError } from '@supabase/supabase-js'
import type { AuthMode, SocialProvider } from './authData'
import { isProviderEnabled, supabase } from './supabase'

export interface User {
  id: string
  name: string
  email: string
}

const auth = supabase?.auth

/** Undefined until the saved session has been checked. */
let user: User | null | undefined = auth ? undefined : null
const listeners = new Set<() => void>()

auth?.onAuthStateChange((_event, session) => {
  const account = session?.user
  user = account ? {
    id: account.id,
    // Google sends `full_name`, the sign-up form `name`.
    name: account.user_metadata.name || account.user_metadata.full_name || account.email || '',
    email: account.email ?? '',
  } : null
  listeners.forEach((listener) => listener())
})

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

/** The signed-in user, shared by the whole site. */
export function useSession() {
  const current = useSyncExternalStore(subscribe, () => user)
  return { user: current, loading: current === undefined }
}

const notSetUp = 'Accounts are not set up yet. Nothing was sent or saved.'

const errorMessages: Readonly<Record<string, string>> = {
  invalid_credentials: 'The email or password is wrong.',
  email_not_confirmed: 'Confirm your email first. The link is in your inbox.',
  user_already_exists: 'An account with this email already exists. Sign in instead.',
  email_exists: 'An account with this email already exists. Sign in instead.',
  email_address_invalid: 'Enter a valid email address.',
  weak_password: 'Choose a stronger password.',
  same_password: 'Choose a password you have not used here before.',
  signup_disabled: 'New accounts are closed right now.',
  over_email_send_rate_limit: 'Too many emails were sent. Try again later.',
  over_request_rate_limit: 'Too many attempts. Try again in a few minutes.',
}

function messageFor(error: AuthError | null) {
  if (!error) return ''
  return errorMessages[error.code ?? ''] ?? 'That did not work. Check your connection and try again.'
}

const field = (form: FormData, name: string) => String(form.get(name) ?? '').trim()

/** Where the emailed links lead. */
const linkTarget = (path: string) => `${location.origin}${path}`

/** Sends the password email, or the confirmation email once more. Resolves to a message when it fails. */
export async function sendEmail(mode: 'sign-up' | 'forgot-password', email: string) {
  if (!auth) return notSetUp
  const { error } = mode === 'sign-up'
    ? await auth.resend({ type: 'signup', email, options: { emailRedirectTo: linkTarget('/sign-in') } })
    : await auth.resetPasswordForEmail(email, { redirectTo: linkTarget('/reset-password') })
  return messageFor(error)
}

/** Sends one of the account forms. `error` is a message for the visitor; `emailSent` means they have to open a link to go on. */
export async function submitAuth(mode: AuthMode, form: FormData): Promise<{ error: string; emailSent?: boolean }> {
  if (!auth) return { error: notSetUp }
  const email = field(form, 'email')
  const password = String(form.get('password') ?? '')

  if (mode === 'sign-in') return { error: messageFor((await auth.signInWithPassword({ email, password })).error) }
  if (mode === 'reset-password') return { error: messageFor((await auth.updateUser({ password })).error) }
  if (mode === 'forgot-password') {
    const error = await sendEmail(mode, email)
    return { error, emailSent: !error }
  }

  const { data, error } = await auth.signUp({
    email,
    password,
    options: { data: { name: field(form, 'name') }, emailRedirectTo: linkTarget('/sign-in') },
  })
  return { error: messageFor(error), emailSent: !error && !data.session }
}

/** Leaves for the provider's page. Resolves to a message only when that is not possible. */
export async function signInWith({ id, name }: SocialProvider) {
  if (!auth) return notSetUp
  try {
    // A provider that is switched off would strand the visitor on a page of raw error text.
    if (!await isProviderEnabled(id)) return `${name} sign in is not available yet.`
  } catch {
    return 'Could not reach Shellter. Check your connection and try again.'
  }
  return messageFor((await auth.signInWithOAuth({ provider: id, options: { redirectTo: `${location.origin}/sign-in` } })).error)
}

/** Signs out this browser only; other devices stay signed in. */
export async function signOut() {
  return messageFor((await auth?.signOut({ scope: 'local' }))?.error ?? null)
}

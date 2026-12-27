import { useEffect, useState } from 'react'
import { emailSentCopy, resendDelay } from './authData'

/** `onResend` resolves to true when the email went out, which starts the wait again. */
export function ResendButton({ onResend }: { onResend: () => Promise<boolean> }) {
  const [readyAt, setReadyAt] = useState(() => Date.now() + resendDelay)
  const [now, setNow] = useState(() => Date.now())
  const [sending, setSending] = useState(false)
  const secondsLeft = Math.max(0, Math.ceil((readyAt - now) / 1000))
  const waiting = secondsLeft > 0

  useEffect(() => {
    if (!waiting) return
    // Reads the clock instead of counting ticks, because browsers slow timers down in background tabs.
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [waiting])

  async function resend() {
    setSending(true)
    if (await onResend()) {
      setNow(Date.now())
      setReadyAt(Date.now() + resendDelay)
    }
    setSending(false)
  }

  return (
    <button
      type="button"
      disabled={waiting || sending}
      className="mt-6 h-11 cursor-pointer rounded-(--radius-control) bg-(--primary) text-base font-medium text-(--primary-foreground) tabular-nums transition-colors hover:bg-(--primary-hover) disabled:cursor-default disabled:opacity-60 motion-reduce:transition-none"
      onClick={resend}
    >
      {waiting ? `${emailSentCopy.resendWait} ${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, '0')}` : emailSentCopy.resend}
    </button>
  )
}

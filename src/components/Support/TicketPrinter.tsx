import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Check, Copy } from 'lucide-react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { printerCopy, views, type PrinterView } from './supportData'
import { TicketPaper } from './TicketPaper'
import type { Ticket } from './tickets'

interface TicketPrinterProps {
  view: PrinterView
  /** The form that the printer's button sends. */
  formId: string
  sending: boolean
  error: string
  ticket: Ticket | null
  onNext: () => void
}

/** Pixels of pulling before the paper gives, and how much it follows until then. */
const tearAt = 74
const hold = 0.24
const rest = { y: 26, rotate: -1.6 }

/** The motor: a line, a short stop, the next line. */
const lines = 18
const feed = Array.from({ length: lines * 2 + 1 }, (_, index) => Math.ceil(index / 2) / lines)

/** Printer after Receipt Printer by emiralbayrak038: https://21st.dev/@emiralbayrak038/components/receipt-printer */
export function TicketPrinter({ view, formId, sending, error, ticket, onNext }: TicketPrinterProps) {
  const reducedMotion = useReducedMotion()
  const [progress, setProgress] = useState<{ ticket: Ticket; stage: 'printed' | 'torn' } | null>(null)
  const [copiedNumber, setCopiedNumber] = useState('')
  const pullStart = useRef<number | null>(null)
  const fed = useMotionValue(0)
  const y = useMotionValue(0)
  const rotate = useMotionValue(0)
  const transform = useTransform(() => `translateY(calc(${(fed.get() - 1) * 100}% + ${y.get()}px)) rotate(${rotate.get()}deg)`)
  // A new ticket has no progress yet, so it starts by printing.
  const phase = !ticket ? 'idle' : progress?.ticket === ticket ? progress.stage : 'printing'
  const copied = ticket?.number === copiedNumber
  const copy = views[view]

  useEffect(() => {
    if (!ticket) return
    y.set(0)
    rotate.set(0)
    const motor = animate(fed, feed, { duration: reducedMotion ? 0 : 2.2, ease: 'linear', onComplete: () => setProgress({ ticket, stage: 'printed' }) })
    return () => motor.stop()
  }, [ticket, reducedMotion, fed, y, rotate])

  function settle(to: { y: number; rotate: number }) {
    const spring = reducedMotion ? { duration: 0 } : { type: 'spring', duration: 0.55, bounce: 0.24 } as const
    animate(y, to.y, spring)
    animate(rotate, to.rotate, spring)
  }

  function tear() {
    if (!ticket) return
    pullStart.current = null
    setProgress({ ticket, stage: 'torn' })
    settle(rest)
  }

  // Touch keeps scrolling the page, because a ticket with answers can be longer than the screen.
  function startPull(event: PointerEvent<HTMLDivElement>) {
    if (phase !== 'printed' || event.pointerType === 'touch' || event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    pullStart.current = event.clientY
  }

  function pull(event: PointerEvent<HTMLDivElement>) {
    if (pullStart.current === null) return
    const distance = event.clientY - pullStart.current
    if (distance > tearAt) tear()
    else y.set(Math.max(0, distance) * hold)
  }

  function release() {
    if (pullStart.current === null) return
    pullStart.current = null
    settle({ y: 0, rotate: 0 })
  }

  async function copyNumber(number: string) {
    await navigator.clipboard.writeText(number)
    setCopiedNumber(number)
  }

  const status = phase === 'idle' ? (sending ? printerCopy.sending : printerCopy.idle) : phase === 'printing' ? printerCopy.printing : copy.ready

  return (
    <div className="printer" data-phase={phase} data-busy={sending || phase === 'printing'}>
      <div className="printer-body">
        <div className="printer-display">
          <p role="status"><span className="printer-light" aria-hidden="true" />{status}</p>
          <div>
            <p className="printer-number">{ticket?.number ?? 'SH-····-····'}</p>
            {ticket && (
              <button type="button" aria-label={copied ? printerCopy.copied : printerCopy.copy} onClick={() => copyNumber(ticket.number)}>
                {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
              </button>
            )}
          </div>
        </div>
        <p className="printer-error" role="alert">{error}</p>
        {ticket ? (
          <button key="paper" className="printer-button" type="button" autoFocus aria-disabled={phase === 'printing'} onClick={phase === 'torn' ? onNext : phase === 'printed' ? tear : undefined}>
            {phase === 'printing' ? printerCopy.printing : phase === 'printed' ? printerCopy.tear : copy.next}
          </button>
        ) : (
          <button key="form" className="printer-button" type="submit" form={formId} disabled={sending}>{sending ? printerCopy.sending : copy.print}</button>
        )}
        <div className="printer-slot" aria-hidden="true" />
      </div>
      {ticket && (
        <div className="printer-outlet">
          <motion.div className="printer-paper" style={{ transform }} inert={phase === 'printing'} onPointerDown={startPull} onPointerMove={pull} onPointerUp={release} onPointerCancel={release}>
            <TicketPaper ticket={ticket} />
          </motion.div>
        </div>
      )}
    </div>
  )
}

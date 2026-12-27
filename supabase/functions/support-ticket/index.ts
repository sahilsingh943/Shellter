import { withSupabase } from '@supabase/server'
import { sendBoth, tablesUrl, text } from '../_shared/mail.ts'
import { adminEmail, ticketEmail } from './emails.ts'

/** shortcut: one limit for all visitors, so the form cannot use up the mailbox; add a captcha and a limit per visitor before launch. */
const hourlyLimit = 30

const checkFailed = '23514'

/** Without 0, 1, I and O, which are easy to mix up. 32 letters, so 5 random bits pick one evenly. */
const letters = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'

const format = (code: string) => `SH-${code.slice(0, 4)}-${code.slice(4)}`

/** Random rather than counted, so nobody can guess the number of someone else's ticket. */
function newNumber() {
  return format([...crypto.getRandomValues(new Uint8Array(8))].map((byte) => letters[byte & 31]).join(''))
}

const failure = (error: string, status: number) => Response.json({ error }, { status })

export default {
  fetch: withSupabase({ auth: 'publishable' }, async (req, { supabaseAdmin }) => {
    const body = await req.json().catch(() => null)
    const email = text(body?.email).toLowerCase()
    const tickets = supabaseAdmin.from('support_tickets')

    if (body?.action === 'find') {
      // Spaces, dashes, small letters and a missing SH are all fine.
      const number = format(text(body.number).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(-8))
      const { data, error } = await tickets
        .select('number, subject, message, status, created_at, replies:support_replies(message, created_at)')
        .eq('number', number)
        .eq('email', email)
        .order('created_at', { referencedTable: 'support_replies' })
        .maybeSingle()
      if (error) {
        console.error(error)
        return failure('unavailable', 500)
      }
      return data ? Response.json(data) : failure('not_found', 404)
    }

    if (body?.action !== 'create') return failure('invalid', 400)

    const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString()
    const { count, error: countError } = await tickets.select('number', { count: 'exact', head: true }).gte('created_at', hourAgo)
    if (countError) {
      console.error(countError)
      return failure('unavailable', 500)
    }
    if ((count ?? 0) >= hourlyLimit) return failure('busy', 429)

    const ticket = { number: newNumber(), email, topic: text(body.topic), subject: text(body.subject).replace(/\s+/g, ' '), message: text(body.message) }
    // The table's own checks validate every field.
    const { error } = await tickets.insert(ticket)
    if (error?.code === checkFailed) return failure('invalid', 400)
    if (error) {
      console.error(error)
      return failure('unavailable', 500)
    }

    sendBoth(email, ticketEmail(ticket.number), adminEmail(ticket, tablesUrl))
    return Response.json({ number: ticket.number, subject: ticket.subject, message: ticket.message, status: 'open', created_at: new Date().toISOString(), replies: [] })
  }),
}

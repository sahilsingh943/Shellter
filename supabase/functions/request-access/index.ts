import { withSupabase } from '@supabase/server'
import { sendBoth, tablesUrl, text } from '../_shared/mail.ts'
import { adminEmail, thankYouEmail } from './emails.ts'

/** shortcut: one limit for all visitors, so the form cannot use up the mailbox; add a captcha and a limit per visitor before launch. */
const hourlyLimit = 30

const duplicate = '23505'
const checkFailed = '23514'

export default {
  fetch: withSupabase({ auth: 'publishable' }, async (req, { supabaseAdmin }) => {
    const body = await req.json().catch(() => null)
    const request = { name: text(body?.name).replace(/\s+/g, ' '), email: text(body?.email).toLowerCase(), system: text(body?.system), version: text(body?.version), purpose: text(body?.purpose) }
    const requests = supabaseAdmin.from('access_requests')

    const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString()
    const { count, error: countError } = await requests.select('id', { count: 'exact', head: true }).gte('created_at', hourAgo)
    if (countError) {
      console.error(countError)
      return Response.json({ error: 'unavailable' }, { status: 500 })
    }
    if ((count ?? 0) >= hourlyLimit) return Response.json({ error: 'busy' }, { status: 429 })

    // The table's own checks validate every field.
    const { error } = await requests.insert(request)
    // Same answer as for a new request, so the form does not reveal who has asked before. No second email either.
    if (error?.code === duplicate) return Response.json({ ok: true })
    if (error?.code === checkFailed) return Response.json({ error: 'invalid' }, { status: 400 })
    if (error) {
      console.error(error)
      return Response.json({ error: 'unavailable' }, { status: 500 })
    }

    sendBoth(request.email, thankYouEmail(request), adminEmail(request, tablesUrl))
    return Response.json({ ok: true })
  }),
}

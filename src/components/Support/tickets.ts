import { FunctionsHttpError } from '@supabase/supabase-js'
import { supabase } from '../Auth/supabase'
import { myTicketsCopy, ticketErrors, ticketFallbackError, type TicketStatus } from './supportData'

export interface Ticket {
  number: string
  subject: string
  message: string
  status: TicketStatus
  created_at: string
  /** Answers from support, oldest first. */
  replies: readonly { message: string; created_at: string }[]
}

export const dateTime = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: 'short' })

type TicketRequest =
  | { action: 'create'; email: string; topic: string; subject: string; message: string }
  | { action: 'find'; email: string; number: string }

export async function sendTicket(request: TicketRequest): Promise<{ ticket: Ticket } | { error: string }> {
  if (!supabase) return { error: ticketFallbackError }
  const { data, error } = await supabase.functions.invoke<Ticket>('support-ticket', { body: request })
  if (data && !error) return { ticket: data }
  const status = error instanceof FunctionsHttpError ? (error.context as Response).status : 0
  return { error: ticketErrors[status] ?? ticketFallbackError }
}

/** Newest first. The database returns only the signed-in user's own tickets. */
export async function listTickets(): Promise<{ tickets: readonly Ticket[] } | { error: string }> {
  if (!supabase) return { error: myTicketsCopy.loadError }
  const { data, error } = await supabase
    .from('support_tickets')
    .select('number, subject, message, status, created_at, replies:support_replies(message, created_at)')
    .order('created_at', { ascending: false })
    .order('created_at', { referencedTable: 'support_replies' })
    .overrideTypes<Ticket[], { merge: false }>()
  return error ? { error: myTicketsCopy.loadError } : { tickets: data }
}

/** Resolves to a message when it fails. */
export async function closeTicket(number: string) {
  // Without a match the database reports no error, so the changed row is asked for.
  const result = await supabase?.from('support_tickets').update({ status: 'closed' }).eq('number', number).select('number')
  return result?.data?.length ? '' : myTicketsCopy.closeError
}

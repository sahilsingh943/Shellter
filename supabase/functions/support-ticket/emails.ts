import { detailRows, layout } from '../_shared/mail.ts'

/** Leaves out everything the visitor typed: the address may belong to someone else, and the form must not carry messages to them. */
export function ticketEmail(number: string) {
  const title = 'We have your ticket'
  return {
    subject: `Your Shellter support ticket ${number}`,
    text: `${title}\n\nYour ticket number is ${number}.\n\nTo see our answer, open Support on the Shellter website, choose "Check a ticket", and enter this number with your email.\n\nDid not ask for this? Ignore this email.\n\nThe Shellter team\nYour workspace. Anywhere.`,
    html: layout(title, `
                <p style="margin: 0">Your ticket number is</p>
                <p style="margin: 12px 0 0; padding: 14px 16px; border: 1px solid #e5e5e5; border-radius: 12px; background-color: #f7f7f7; font-family: Menlo, Consolas, monospace; font-size: 20px; color: #171717">${number}</p>
                <p style="margin: 20px 0 0">To see our answer, open Support on the Shellter website, choose <strong style="color: #171717">Check a ticket</strong>, and enter this number with your email.</p>
                <p style="margin: 24px 0 0; font-size: 14px">Did not ask for this? Ignore this email.</p>
                <p style="margin: 24px 0 0; font-size: 14px">The Shellter team<br>Your workspace. Anywhere.</p>`),
  }
}

export function adminEmail(ticket: { number: string; email: string; topic: string; subject: string; message: string }, tablesUrl: string) {
  const rows = [['Ticket', ticket.number], ['Email', ticket.email], ['Topic', ticket.topic], ['Subject', ticket.subject], ['Message', ticket.message]]
  const title = 'New support ticket'
  const how = 'To answer, add a row to support_replies with this ticket number and your message. The visitor sees it when they check the ticket.'
  return {
    subject: `Support ticket ${ticket.number}: ${ticket.subject}`,
    text: `${title}\n\n${rows.map(([label, value]) => `${label}: ${value}`).join('\n')}\n\n${how}\n${tablesUrl}`,
    html: layout(title, `
                ${detailRows(rows)}
                <p style="margin: 24px 0 0">${how}</p>
                <p style="margin: 24px 0 0"><a href="${tablesUrl}" style="display: inline-block; padding: 13px 24px; border-radius: 8px; background-color: #0a0a0a; font-weight: 500; color: #ffffff; text-decoration: none">Open the tables</a></p>`),
  }
}

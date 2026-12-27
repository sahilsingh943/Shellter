import nodemailer from 'nodemailer'

/** Provided by Supabase; keeps the function alive until the promise settles. */
declare const EdgeRuntime: { waitUntil(promise: Promise<unknown>): void }

interface Email {
  subject: string
  text: string
  html: string
}

const user = Deno.env.get('SMTP_USER') ?? ''
const port = Number(Deno.env.get('SMTP_PORT') ?? 465)
const mailer = nodemailer.createTransport({
  host: Deno.env.get('SMTP_HOST') ?? 'smtp.titan.email',
  port,
  secure: port === 465,
  auth: { user, pass: Deno.env.get('SMTP_PASS') ?? '' },
})
const from = { name: 'Shellter', address: user }
const project = new URL(Deno.env.get('SUPABASE_URL')!).hostname.split('.')[0]

/** Where the owner reads and edits the tables. */
export const tablesUrl = `https://supabase.com/dashboard/project/${project}/editor`

/** Text from a request body; anything else counts as empty. */
export const text = (value: unknown) => typeof value === 'string' ? value.trim() : ''

/** Sends one email to the visitor and one to the owner, after the response, so nobody waits for the mail server. */
export function sendBoth(visitor: string, visitorEmail: Email, adminEmail: Email) {
  const address = { name: '', address: visitor }
  EdgeRuntime.waitUntil(Promise.allSettled([
    mailer.sendMail({ from, to: address, ...visitorEmail }),
    mailer.sendMail({ from, to: Deno.env.get('ADMIN_EMAIL') || user, replyTo: address, ...adminEmail }),
  ]).then((results) => results.forEach((result, index) => {
    if (result.status === 'rejected') console.error(index ? 'Admin email failed:' : 'Visitor email failed:', result.reason)
  })))
}

export const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`)

/** Same look as supabase/templates/*.html. */
export function layout(title: string, body: string) {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title}</title>
  </head>
  <body style="margin: 0; padding: 0; background-color: #f7f7f7">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f7f7f7">
      <tr>
        <td align="center" style="padding: 32px 16px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 520px; background-color: #ffffff; border: 1px solid #e5e5e5; border-radius: 16px; font-family: Inter, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #171717">
            <tr>
              <td style="padding: 32px 32px 0; font-size: 20px; font-weight: 600; letter-spacing: -0.03em">Shellter</td>
            </tr>
            <tr>
              <td style="padding: 24px 32px 32px; font-size: 16px; line-height: 1.6; color: #525252">
                <h1 style="margin: 0 0 12px; font-size: 26px; line-height: 1.3; font-weight: 500; letter-spacing: -0.03em; color: #171717">${title}</h1>
                ${body}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`
}

/** Label and value pairs as a table; the values may come from a visitor. */
export function detailRows(rows: readonly (readonly string[])[]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size: 16px">
                  ${rows.map(([label, value]) => `<tr>
                    <td valign="top" style="width: 80px; padding: 10px 12px 10px 0; border-top: 1px solid #e5e5e5">${label}</td>
                    <td style="padding: 10px 0; border-top: 1px solid #e5e5e5; color: #171717; word-break: break-word; white-space: pre-line">${escapeHtml(value)}</td>
                  </tr>`).join('')}
                </table>`
}

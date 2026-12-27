import { detailRows, layout } from '../_shared/mail.ts'

export interface AccessRequest {
  name: string
  email: string
  system: string
  /** Empty when an older copy of the form was open. */
  version: string
  purpose: string
}

const systemLabels: Record<string, string> = { windows: 'Windows', macos: 'macOS', linux: 'Linux', shellter: 'Shellter OS' }

/** Leaves out everything the visitor typed: the address may belong to someone else, and the form must not carry messages to them. */
export function thankYouEmail({ system, version }: AccessRequest) {
  const label = version || systemLabels[system]
  const title = 'Thank you for your request'
  return {
    subject: 'We received your Shellter early access request',
    text: `${title}\n\nYou asked to try ${label} on Shellter. We read every request and will email you when yours is approved.\n\nDid not ask for this? Ignore this email.\n\nThe Shellter team\nYour workspace. Anywhere.`,
    html: layout(title, `
                <p style="margin: 0">You asked to try <strong style="color: #171717">${label}</strong> on Shellter. We read every request and will email you when yours is approved.</p>
                <p style="margin: 24px 0 0; font-size: 14px">Did not ask for this? Ignore this email.</p>
                <p style="margin: 24px 0 0; font-size: 14px">The Shellter team<br>Your workspace. Anywhere.</p>`),
  }
}

export function adminEmail({ name, email, system, version, purpose }: AccessRequest, reviewUrl: string) {
  const rows = [['Name', name], ['Email', email], ['System', systemLabels[system]], ['Version', version || 'Not given'], ['Use', purpose || 'Not given']]
  const title = 'New early access request'
  return {
    subject: `Early access request from ${name}`,
    text: `${title}\n\n${rows.map(([label, value]) => `${label}: ${value}`).join('\n')}\n\nAll requests: ${reviewUrl}`,
    html: layout(title, `
                ${detailRows(rows)}
                <p style="margin: 24px 0 0"><a href="${reviewUrl}" style="display: inline-block; padding: 13px 24px; border-radius: 8px; background-color: #0a0a0a; font-weight: 500; color: #ffffff; text-decoration: none">See all requests</a></p>
                <p style="margin: 24px 0 0; font-size: 14px">Reply to this email to write to the person who asked.</p>`),
  }
}

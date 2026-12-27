import type { ServerResponse } from 'node:http'
import express, { type NextFunction, type Request, type Response } from 'express'
import morgan from 'morgan'

/** Accounts live in Supabase, which the browser talks to directly; routes that need a server of our own go here. */
export const app = express()
app.disable('x-powered-by')
// Behind a host's proxy every visitor would be logged under one address without this.
app.set('trust proxy', Number(process.env.TRUST_PROXY ?? 0))
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))

/**
 * Locks down the demo desktops in public/sandbox, code we did not write: no access to this site's
 * storage or sign-in, and no requests to other sites except pages opened in the demo's own browser.
 */
export function sandboxHeaders(_request: unknown, response: ServerResponse, next: () => void) {
  response.setHeader('Content-Security-Policy', [
    'sandbox allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox',
    "default-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    'frame-src https:',
    "frame-ancestors 'self'",
  ].join('; '))
  // The sandbox has no origin, so its scripts and fonts count as requests from another site.
  response.setHeader('Access-Control-Allow-Origin', '*')
  next()
}
app.use('/sandbox', sandboxHeaders)

app.use('/api', (_request, response) => {
  response.status(404).json({ error: 'Not found.' })
})

app.use((error: Error & { status?: number }, _request: Request, response: Response, next: NextFunction) => {
  if (response.headersSent) {
    next(error)
    return
  }
  console.error(error)
  response.status(error.status ?? 500).json({ error: 'Something went wrong. Try again.' })
})

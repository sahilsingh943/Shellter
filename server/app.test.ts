import assert from 'node:assert/strict'
import type { ServerResponse } from 'node:http'
import type { AddressInfo } from 'node:net'
import { after, test } from 'node:test'
import { app, sandboxHeaders } from './app.ts'

const server = app.listen(0)
after(() => server.close())

test('an unknown API address answers with JSON, not a page', async () => {
  const response = await fetch(`http://127.0.0.1:${(server.address() as AddressInfo).port}/api/unknown`)
  assert.equal(response.status, 404)
  assert.deepEqual(await response.json(), { error: 'Not found.' })
})

test('the demo desktops are sent without access to the site', () => {
  const headers = new Map<string, unknown>()
  sandboxHeaders(undefined, { setHeader: (name: string, value: unknown) => headers.set(name, value) } as unknown as ServerResponse, () => {})
  const policy = String(headers.get('Content-Security-Policy'))
  assert.match(policy, /^sandbox allow-scripts/)
  assert.doesNotMatch(policy, /allow-same-origin|unsafe-eval/)
})

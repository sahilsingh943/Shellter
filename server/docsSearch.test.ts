import assert from 'node:assert/strict'
import { test } from 'node:test'
import { searchGuides } from '../src/components/Docs/search.ts'

test('the documentation search needs every word and puts titles first', () => {
  const guides = [
    { title: 'Tickets', summary: 'Ask for help', sections: [{ heading: 'Send', steps: ['Never send a password'] }] },
    { title: 'Your password', summary: 'Sign in', words: 'login', sections: [{ heading: 'Reset' }] },
  ]
  const find = (query: string) => searchGuides(guides, query).map(({ title }) => title)

  assert.deepEqual(find('PASSWORD'), ['Your password', 'Tickets'])
  assert.deepEqual(find('login reset'), ['Your password'])
  assert.deepEqual(find('password banana'), [])
  assert.deepEqual(find('  '), [])
})

import assert from 'node:assert/strict'
import { test } from 'node:test'
import { closestPage } from '../src/components/NotFound/closest.ts'

test('an unknown address leads to the page it most likely meant', () => {
  const pages = ['Home /', 'Log in /sign-in', 'Sign up /sign-up', 'Windows /operating-systems/windows', 'Mac /operating-systems/mac', 'Shellter Home /products/home', 'Raise a Support Ticket /help/support-ticket', 'Shell Store /shell-store']
    .map((line) => ({ label: line.slice(0, line.lastIndexOf(' ')), href: line.slice(line.lastIndexOf(' ') + 1) }))
  const guess = (path: string) => closestPage(path, pages)?.href

  assert.equal(guess('/home'), '/')
  assert.equal(guess('/products/home'), '/products/home')
  assert.equal(guess('/login'), '/sign-in')
  assert.equal(guess('/signup/'), '/sign-up')
  assert.equal(guess('/windos'), '/operating-systems/windows')
  assert.equal(guess('/macos'), '/operating-systems/mac')
  assert.equal(guess('/support'), '/help/support-ticket')
  assert.equal(guess('/shel-stor'), '/shell-store')
  assert.equal(guess('/wp-admin.php'), undefined)
  assert.equal(guess('/%E0%A4%'), undefined)
  assert.equal(guess(`/${'x'.repeat(100000)}`), undefined)
})

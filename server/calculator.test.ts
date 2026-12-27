import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cleared, divideError, press } from '../src/components/WindowsDemo/calculator.ts'

const type = (keys: string) => [...keys].reduce(press, cleared).display

test('the calculator on the Windows page adds up', () => {
  assert.equal(type('12+3='), '15')
  assert.equal(type('2+3×4='), '20')
  assert.equal(type('.1+.2='), '0.3')
  assert.equal(type('8+−3='), '5')
  assert.equal(type('50%'), '0.5')
  assert.equal(type('12⌫+5±='), '-4')
  assert.equal(type('5÷0='), divideError)
  assert.equal(type('5÷0=7'), '7')
  assert.equal(type('0.05'), '0.05')
  assert.equal(type('2+3=9'), '9')
})

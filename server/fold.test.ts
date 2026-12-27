import assert from 'node:assert/strict'
import { test } from 'node:test'
import { foldShape } from '../src/components/Footer/fold.ts'

test('a fold carries the grabbed corner to the pointer', () => {
  const [a, b, c, d, e, f] = foldShape({ x: 400, y: 30, dx: -80, dy: 25 })!.mirror
  assert.ok(Math.abs(a * 400 + c * 30 + e - 320) < 1e-9)
  assert.ok(Math.abs(b * 400 + d * 30 + f - 55) < 1e-9)
  assert.equal(foldShape({ x: 400, y: 30, dx: 0, dy: 0 }), null)
})

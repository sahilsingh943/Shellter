import assert from 'node:assert/strict'
import { test } from 'node:test'
import { run, type ShellFile } from '../src/components/Linux/shell.ts'

test('the terminal on the Linux page changes only its own files', () => {
  let files: readonly ShellFile[] = [{ name: 'a.txt', body: 'one\ntwo' }, { name: 'b.md', body: 'three' }]
  const type = (line: string) => {
    const result = run(line, files)
    files = result.files
    return result.output
  }
  const names = () => files.map(({ name }) => name).join(' ')

  assert.equal(type('ls'), 'a.txt\nb.md')
  assert.equal(type('cat a.txt b.md'), 'one\ntwo\nthree')
  assert.equal(type('grep tw a.txt'), 'two')
  assert.equal(type('echo hi > "my file.txt"'), '')
  type('echo there >> "my file.txt"')
  assert.equal(type('cat "my file.txt"'), 'hi\nthere')
  assert.equal(type('echo "a > b *"'), 'a > b *')
  type('mv b.md c.md')
  type('cp c.md d.md')
  assert.equal(type('cat d.md'), 'three')
  assert.equal(names(), 'a.txt my file.txt c.md d.md')
  type('rm *.txt')
  assert.equal(names(), 'c.md d.md')

  assert.match(type('rm nope'), /No such file/)
  assert.match(type('rm -rf /'), /dangerous/)
  assert.match(type('touch ../x'), /one folder/)
  assert.match(type('echo hi >'), /syntax error/)
  assert.match(type('mv c.md c.md'), /same file/)
  assert.match(type('alert(1)'), /command not found/)
  assert.equal(type('   '), '')
  assert.equal(names(), 'c.md d.md')

  for (let count = 0; count < 40; count++) type(`touch f${count}`)
  assert.equal(files.length, 18)
  assert.equal(type('mv f0 g0'), '', 'renaming works in a full folder')
  type('rm *')
  assert.equal(files.length, 0)
})

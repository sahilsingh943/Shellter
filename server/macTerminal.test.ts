import assert from 'node:assert/strict'
import { test } from 'node:test'
import { type Folder, unique_name } from '../OS/macos/src/helpers/files.ts'
import { run } from '../OS/macos/src/helpers/terminal.ts'

test('the macOS demo terminal works on its own files only', () => {
  const home: Folder = { kind: 'folder', name: 'Home', children: [{ kind: 'folder', name: 'Documents', children: [{ kind: 'text', name: 'My list.txt', body: 'Milk' }] }] }

  const inside = run('cd documents', home, [])
  assert.deepEqual(inside.path, ['Documents'])
  assert.equal(run('ls', home, inside.path).output, 'My list.txt')
  assert.equal(run('cat "My list.txt"', home, inside.path).output, 'Milk')
  assert.equal(run('cat ~/Documents/My\\ list.txt', home, []).output, 'Milk')
  assert.deepEqual(run('cd ../../..', home, inside.path).path, [])
  assert.match(run('cd "My list.txt"', home, inside.path).output, /not a directory/)

  run('mkdir New', home, [])
  assert.match(run('mkdir new', home, []).output, /File exists/)
  assert.match(run('mkdir a/b', home, []).output, /without/)
  assert.equal(unique_name(home, 'New'), 'New 2')
  assert.equal(unique_name(home.children[0] as Folder, 'My list.txt'), 'My list 2.txt')
  assert.match(run('alert(1)', home, []).output, /command not found/)
})

export interface ShellFile {
  name: string
  body: string
}

export interface ShellResult {
  output: string
  files: readonly ShellFile[]
  clear?: boolean
}

const maxFiles = 18
const maxName = 32

export const help = `ls                 list the files
cat <file>         read a file
echo <text>        print text
echo <text> > a    write it to a file
touch <file>       make an empty file
cp <file> <new>    copy a file
mv <file> <new>    rename a file
rm <file>          delete a file
grep <word> <file> find a word
pwd, whoami, date, uname, clear`

interface Word { text: string, quoted: boolean }

/** Words split at spaces; quotes keep them together and keep `*` and `>` as text. */
function split(line: string): Word[] {
  return [...line.matchAll(/"([^"]*)"|'([^']*)'|(>>?)|([^\s"'>]+)/g)]
    .map(([, double, single, arrow, plain]) => ({ text: double ?? single ?? arrow ?? plain, quoted: double !== undefined || single !== undefined }))
}

/** `*` stands for any text, as in `rm *.txt`; without a match the pattern stays as it is. */
function expand({ text, quoted }: Word, files: readonly ShellFile[]) {
  if (quoted || !text.includes('*')) return [text]
  const pattern = new RegExp(`^${text.split('*').map((part) => part.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*')}$`)
  const names = files.map(({ name }) => name).filter((name) => pattern.test(name))
  return names.length ? names : [text]
}

/** Works on the given files only. Nothing typed here is ever run as code. */
export function run(line: string, files: readonly ShellFile[]): ShellResult {
  const words = split(line)
  const arrow = words.findIndex(({ text, quoted }) => !quoted && /^>>?$/.test(text))
  const [command, ...rest] = (arrow < 0 ? words : words.slice(0, arrow)).flatMap((word) => expand(word, files))
  const options = command === 'echo' ? [] : rest.filter((word) => /^-./.test(word))
  const names = rest.filter((word) => !options.includes(word))
  const say = (output = ''): ShellResult => ({ output, files })
  const bodyOf = (name: string) => files.find((file) => file.name === name)?.body

  function write(name: string, body: string, into = files): ShellResult {
    if (/\/|^\.{0,2}$/.test(name)) return say(`${command}: ${name}: this demo has one folder only`)
    if (name.length > maxName) return say(`${command}: ${name}: File name too long`)
    if (into.some((file) => file.name === name)) return { output: '', files: into.map((file) => file.name === name ? { name, body } : file) }
    if (into.length >= maxFiles) return say(`${command}: ${name}: No space left on device`)
    return { output: '', files: [...into, { name, body }] }
  }

  function result(): ShellResult {
    switch (command) {
      case undefined: return say()
      case 'help': return say(help)
      case 'pwd': return say('/home/guest')
      case 'whoami': return say('guest')
      case 'uname': return say('Linux')
      case 'date': return say(new Date().toString())
      case 'clear': return { ...say(), clear: true }
      case 'echo': return say(rest.join(' '))
      case 'sudo': return say('guest is not in the sudoers file.')
      case 'ls': {
        const missing = names.find((name) => bodyOf(name) === undefined)
        if (missing !== undefined) return say(`ls: cannot access '${missing}': No such file or directory`)
        return say((names.length ? names : files.map(({ name }) => name).sort()).join('\n'))
      }
      case 'cat':
        if (!names.length) return say('usage: cat <file>')
        return say(names.map((name) => bodyOf(name) ?? `cat: ${name}: No such file or directory`).join('\n'))
      case 'grep': {
        const [word, name] = names
        if (name === undefined) return say('usage: grep <word> <file>')
        return say(bodyOf(name)?.split('\n').filter((text) => text.includes(word)).join('\n') ?? `grep: ${name}: No such file or directory`)
      }
      case 'touch':
        if (!names.length) return say('touch: missing file operand')
        return names.reduce<ShellResult>((last, name) => last.output || bodyOf(name) !== undefined ? last : write(name, '', last.files), say())
      case 'cp':
      case 'mv': {
        const [from, to] = names
        if (names.length !== 2) return say(`usage: ${command} <file> <new name>`)
        const body = bodyOf(from)
        if (body === undefined) return say(`${command}: cannot stat '${from}': No such file or directory`)
        if (from === to) return say(`${command}: '${from}' and '${to}' are the same file`)
        if (command === 'cp') return write(to, body)
        // Frees the old place first, so a rename also works when the folder is full.
        const moved = write(to, body, files.filter(({ name }) => name !== from))
        return moved.output ? { ...moved, files } : moved
      }
      case 'rm': {
        if (names.some((name) => name === '/')) return say("rm: it is dangerous to operate recursively on '/'")
        if (!names.length) return say('rm: missing operand')
        const missing = names.filter((name) => bodyOf(name) === undefined)
        return {
          output: options.some((option) => option.includes('f')) ? '' : missing.map((name) => `rm: cannot remove '${name}': No such file or directory`).join('\n'),
          files: files.filter(({ name }) => !names.includes(name)),
        }
      }
      default: return say(`bash: ${command}: command not found`)
    }
  }

  if (arrow < 0) return result()
  const target = words[arrow + 1]?.text
  if (!target) return say("bash: syntax error near unexpected token `newline'")
  const { output } = result()
  return write(target, words[arrow].text === '>>' ? [bodyOf(target), output].filter(Boolean).join('\n') : output)
}

import { useId, useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { RotateCcw } from 'lucide-react'
import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import { layoutSpring } from '../Hero/heroData'
import { FileCard } from './FileCard'
import { homeFiles, linuxCopy, suggestions, typeOf } from './linuxData'
import { run } from './shell'

const copy = linuxCopy.terminal
/** Older lines are dropped, so a long visit does not slow the page. */
const maxEntries = 60

interface Entry {
  id: number
  command?: string
  output: string
}

const welcome: Entry = { id: 0, output: copy.welcome }

/** The files and the terminal show the same list, so a command moves the cards. */
export function LinuxTerminal() {
  const id = useId()
  const log = useRef<HTMLDivElement>(null)
  const count = useRef(0)
  const [files, setFiles] = useState(homeFiles)
  const [entries, setEntries] = useState<readonly Entry[]>([welcome])
  const [text, setText] = useState('')
  const [history, setHistory] = useState<readonly string[]>([])
  /** Steps back in the history; 0 is the line being typed. */
  const [back, setBack] = useState(0)

  useLayoutEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight }, [entries])

  function execute(command: string) {
    const result = run(command, files)
    count.current += 1
    const entry = { id: count.current, command, output: result.output }
    setFiles(result.files)
    setEntries(result.clear ? [] : [...entries, entry].slice(-maxEntries))
    if (command.trim()) setHistory([...history, command].slice(-maxEntries))
    setBack(0)
    setText('')
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    execute(text)
  }

  function recall(event: KeyboardEvent) {
    const next = back + (event.key === 'ArrowUp' ? 1 : event.key === 'ArrowDown' ? -1 : 0)
    if (next === back || next < 0 || next > history.length) return
    event.preventDefault()
    setBack(next)
    setText(next ? history[history.length - next] : '')
  }

  function reset() {
    setFiles(homeFiles)
    setEntries([welcome])
    setText('')
    setBack(0)
  }

  return (
    <section className="ospage-section" aria-labelledby={id}>
      <h2 id={id}>{copy.title}</h2>
      <p className="ospage-intro">{copy.description}</p>
      <div className="linux-desk">
        <MotionConfig reducedMotion="user" transition={layoutSpring}>
          <ul className="linux-files" aria-label={copy.files}>
            <AnimatePresence mode="popLayout" initial={false}>
              {files.map(({ name }) => (
                <motion.li key={name} layout initial={{ opacity: 0, scale: 0.4, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.4, rotate: 14, y: 40 }}>
                  <button type="button" onClick={() => execute(/[\s*>]/.test(name) ? `cat "${name}"` : `cat ${name}`)}>
                    <FileCard type={typeOf(name)} />
                    <span>{name}</span>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
            {!files.length && <li className="linux-empty">{copy.empty}</li>}
          </ul>
        </MotionConfig>
        <div className="linux-terminal" role="group" aria-label={copy.label}>
          <p className="linux-bar"><span>guest@shellter: ~</span><button type="button" onClick={reset}><RotateCcw size={14} aria-hidden="true" />{copy.reset}</button></p>
          <div ref={log} className="linux-log" role="log" tabIndex={0} aria-label={copy.label}>
            {entries.map(({ id: key, command, output }) => (
              <div key={key}>
                {command !== undefined && <p><b>guest@shellter:~$</b> {command}</p>}
                {output && <pre>{output}</pre>}
              </div>
            ))}
          </div>
          <form onSubmit={submit}>
            <span aria-hidden="true">$</span>
            <input value={text} onChange={({ target }) => setText(target.value)} onKeyDown={recall} aria-label={copy.input} placeholder={copy.input} maxLength={200} autoCapitalize="off" autoComplete="off" autoCorrect="off" spellCheck={false} />
          </form>
        </div>
      </div>
      <div className="linux-try" role="group" aria-label={copy.try}>
        <span aria-hidden="true">{copy.try}</span>
        {suggestions.map((command) => <button key={command} type="button" onClick={() => execute(command)}><code>{command}</code></button>)}
      </div>
      <p className="ospage-legal">{copy.note}</p>
    </section>
  )
}

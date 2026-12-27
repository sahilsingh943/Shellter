import { useEffect, useId, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from 'react'
import { BatteryFull, Check, Maximize, Monitor, Volume2, Wifi } from 'lucide-react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { Link } from 'react-router-dom'
import { WindowsElevenIcon } from '../Hero/WindowsIcons'
import { CalculatorApp, Files, Notepad, Paint, SettingsApp, type Look, type Note, type Picture } from './apps'
import { accents, appById, demoApps, demoCopy as copy, firstNote, tasks, wallpapers, type AppId, type DemoWindowState, type TaskId, type WindowMode } from './demoData'
import { DemoIcon } from './DemoIcon'
import { DemoWindow } from './DemoWindow'
import { StartMenu } from './StartMenu'
import './WindowsDemo.css'

const openState = (app: AppId, z: number): DemoWindowState => ({ app, ...appById(app).start, mode: 'normal', minimized: false, z })

/** Small screens start with an empty desktop, because one window would cover it. */
const firstWindows = () => matchMedia('(min-width: 768px)').matches ? [openState('files', 1), openState('notepad', 2)] : []

/** Lowest number that is not taken yet, so a name never repeats. */
function nextName(kind: string, taken: readonly { name: string }[]) {
  let number = 1
  while (taken.some(({ name }) => name === `${kind} ${number}`)) number += 1
  return `${kind} ${number}`
}

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 5000)
    return () => clearInterval(timer)
  }, [])
  return (
    <time className="wdemo-clock">
      {now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}<br />{now.toLocaleDateString()}
    </time>
  )
}

/** A small working desktop: windows, Start menu and five apps. Nothing is stored. */
export function WindowsDemo() {
  const id = useId()
  const desk = useRef<HTMLDivElement>(null)
  const startButton = useRef<HTMLButtonElement>(null)
  const [windows, setWindows] = useState(firstWindows)
  const [startOpen, setStartOpen] = useState(false)
  const [menu, setMenu] = useState<{ x: number, y: number } | null>(null)
  const [preview, setPreview] = useState<WindowMode | null>(null)
  const [look, setLook] = useState<Look>({ dark: false, accent: accents[0].color, wallpaper: wallpapers[0].name, taskbar: 'center' })
  const [notes, setNotes] = useState<readonly Note[]>([{ name: 'Welcome', text: 'Welcome to the demo desktop.\n\nNotes you save appear next to this one.' }])
  const [draft, setDraft] = useState<Note>({ name: '', text: firstNote })
  const [pictures, setPictures] = useState<readonly Picture[]>([])
  const [message, setMessage] = useState('')
  const [done, setDone] = useState<readonly TaskId[]>([])

  const visible = windows.filter(({ minimized }) => !minimized)
  const top = Math.max(0, ...visible.map(({ z }) => z))
  const active = visible.find(({ z }) => z === top)?.app
  const picture = pictures.find(({ name }) => name === look.wallpaper)
  const { art: Wallpaper } = wallpapers.find(({ name }) => name === look.wallpaper) ?? wallpapers[0]

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(''), 3500)
    return () => clearTimeout(timer)
  }, [message])

  const finish = (task: TaskId) => setDone((current) => current.includes(task) ? current : [...current, task])

  /** Opens an app, or brings its window back to the front. */
  function open(app: AppId) {
    setStartOpen(false)
    setMenu(null)
    setWindows((current) => {
      const z = Math.max(0, ...current.map((item) => item.z)) + 1
      return current.some((item) => item.app === app)
        ? current.map((item) => item.app === app ? { ...item, minimized: false, z } : item)
        : [...current, openState(app, z)]
    })
  }

  function change(app: AppId, changes: Partial<DemoWindowState>) {
    setWindows((current) => current.map((item) => item.app === app ? { ...item, ...changes } : item))
    if (changes.mode === 'left' || changes.mode === 'right') finish('snap')
    if (changes.minimized) focusTask(app)
  }

  function close(app: AppId) {
    setWindows((current) => current.filter((item) => item.app !== app))
    focusTask(app)
  }

  /** The window that had focus is gone; keep keyboard users on the desktop. */
  const focusTask = (app: AppId) => desk.current?.querySelector<HTMLElement>(`[data-task="${app}"]`)?.focus({ preventScroll: true })

  function changeLook(changes: Partial<Look>) {
    setLook((current) => ({ ...current, ...changes }))
    if (changes.wallpaper) finish('wallpaper')
  }

  function saveNote() {
    const note = { name: draft.name || nextName('Note', notes), text: draft.text }
    setDraft(note)
    setNotes(notes.some(({ name }) => name === note.name) ? notes.map((item) => item.name === note.name ? note : item) : [...notes, note])
    setMessage(`${note.name}.txt is in Documents.`)
    finish('note')
  }

  function savePicture(src: string) {
    const name = nextName('Drawing', pictures)
    setPictures([...pictures, { name, src }])
    setMessage(`${name} is in Pictures. You can use it as the wallpaper.`)
    finish('draw')
  }

  function closeMenus({ target }: PointerEvent) {
    if (!(target instanceof Element) || target.closest('.wdemo-start, .wdemo-menu, [data-start]')) return
    setStartOpen(false)
    setMenu(null)
  }

  function openMenu(event: MouseEvent<HTMLElement>) {
    event.preventDefault()
    const box = event.currentTarget.getBoundingClientRect()
    setStartOpen(false)
    setMenu({ x: Math.min(event.clientX - box.left, box.width - 200), y: Math.min(event.clientY - box.top, box.height - 150) })
  }

  const newNote = () => setDraft({ name: '', text: '' })

  const content: Readonly<Record<AppId, ReactNode>> = {
    files: <Files notes={notes} pictures={pictures} onWallpaper={(name) => changeLook({ wallpaper: name })} onOpenNote={(note) => { setDraft(note); open('notepad') }} />,
    notepad: <Notepad note={draft} onChange={(text) => setDraft({ ...draft, text })} onSave={saveNote} onNew={newNote} />,
    paint: <Paint onSave={savePicture} />,
    calculator: <CalculatorApp />,
    settings: <SettingsApp look={look} pictures={pictures} onChange={changeLook} />,
  }

  return (
    <MotionConfig reducedMotion="user">
      <section className="wdemo" aria-labelledby={id}>
        <h2 id={id}>{copy.title}</h2>
        <p className="wdemo-intro">{copy.description}</p>

        <ul className="wdemo-tasks" aria-label={copy.tasks}>
          {tasks.map(({ id: task, label, app }) => (
            <li key={task} data-task-id={task}>
              <button type="button" data-done={done.includes(task)} onClick={() => open(app)}>
                <span aria-hidden="true">{done.includes(task) && <Check size={13} strokeWidth={3} />}</span>
                {label}{done.includes(task) && <span className="sr-only">, done</span>}
              </button>
            </li>
          ))}
        </ul>

        <div
          ref={desk}
          className="wdemo-desk"
          data-dark={look.dark}
          data-taskbar={look.taskbar}
          style={{ '--accent': look.accent } as CSSProperties}
          onPointerDownCapture={closeMenus}
          onKeyDown={({ key }) => {
            if (key !== 'Escape') return
            if (startOpen) startButton.current?.focus({ preventScroll: true })
            setStartOpen(false)
            setMenu(null)
          }}
        >
          <div className="wdemo-wallpaper" key={look.wallpaper} aria-hidden="true">{picture ? <img src={picture.src} alt="" /> : <Wallpaper />}</div>

          <div className="wdemo-area">
            <div className="wdemo-surface" onContextMenu={openMenu}>
              <ul>
                {demoApps.map((app) => <li key={app.id}><button type="button" onClick={() => open(app.id)}><DemoIcon app={app} size={42} /><span>{app.name}</span></button></li>)}
              </ul>
            </div>
            {preview && <div className="wdemo-preview" data-mode={preview} style={{ zIndex: top }} />}
            <AnimatePresence>
              {windows.map((state) => (
                <DemoWindow
                  key={state.app}
                  state={state}
                  active={state.app === active}
                  onFocus={() => { if (state.app !== active) open(state.app) }}
                  onChange={(changes) => change(state.app, changes)}
                  onClose={() => close(state.app)}
                  onPreview={setPreview}
                >
                  {content[state.app]}
                </DemoWindow>
              ))}
            </AnimatePresence>
          </div>

          {menu && (
            <div className="wdemo-menu" style={{ left: menu.x, top: menu.y }}>
              <button type="button" onClick={() => open('settings')}>Change wallpaper</button>
              <button type="button" onClick={() => { newNote(); open('notepad') }}>New note</button>
              <button type="button" onClick={() => { setLook({ ...look, dark: !look.dark }); setMenu(null) }}>{look.dark ? 'Light mode' : 'Dark mode'}</button>
            </div>
          )}

          <AnimatePresence>{startOpen && <StartMenu onOpen={open} />}</AnimatePresence>
          <p className="wdemo-message" role="status" data-shown={Boolean(message)}>{message}</p>

          <div className="wdemo-taskbar">
            <div role="group" aria-label="Taskbar">
              <button ref={startButton} type="button" data-start aria-label="Start" aria-expanded={startOpen} onClick={() => { setMenu(null); setStartOpen(!startOpen) }}><WindowsElevenIcon /></button>
              {demoApps.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  data-task={app.id}
                  data-open={windows.some((item) => item.app === app.id)}
                  data-active={app.id === active}
                  aria-label={app.name}
                  title={app.name}
                  onClick={() => app.id === active ? change(app.id, { minimized: true }) : open(app.id)}
                >
                  <DemoIcon app={app} size={28} />
                </button>
              ))}
            </div>
            <div className="wdemo-tray">
              <Wifi size={15} aria-hidden="true" /><Volume2 size={15} aria-hidden="true" /><BatteryFull size={17} aria-hidden="true" />
              <Clock />
            </div>
          </div>
        </div>

        <div className="wdemo-foot">
          <p>{done.length === tasks.length && <strong role="status">{copy.done} </strong>}{copy.note}</p>
          <Link to="/operating-systems/windows/try"><Monitor size={16} aria-hidden="true" />{copy.sandbox}</Link>
          {document.fullscreenEnabled && (
            <button type="button" onClick={() => { void desk.current?.requestFullscreen() }}><Maximize size={16} aria-hidden="true" />{copy.fullScreen}</button>
          )}
        </div>
      </section>
    </MotionConfig>
  )
}

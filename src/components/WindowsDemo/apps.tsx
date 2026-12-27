import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { Eraser, FileText, Image, Save } from 'lucide-react'
import { calculatorKeys, cleared, press } from './calculator'
import { accents, penColors, wallpapers } from './demoData'

export interface Note {
  /** Empty until it is saved for the first time. */
  name: string
  text: string
}

export interface Picture {
  name: string
  src: string
}

export interface Look {
  dark: boolean
  accent: string
  wallpaper: string
  taskbar: 'center' | 'left'
}

export function Notepad({ note, onChange, onSave, onNew }: { note: Note, onChange: (text: string) => void, onSave: () => void, onNew: () => void }) {
  return (
    <div className="wdemo-notepad">
      <div className="wdemo-tools">
        <button type="button" onClick={onNew}>New</button>
        <button type="button" onClick={onSave}><Save size={14} aria-hidden="true" />Save</button>
        <span>{note.name ? `${note.name}.txt` : 'Not saved'}</span>
      </div>
      <textarea
        data-autofocus
        aria-label="Note"
        spellCheck={false}
        value={note.text}
        onChange={({ target }) => onChange(target.value)}
        onKeyDown={(event) => {
          if (event.key.toLowerCase() !== 's' || !(event.metaKey || event.ctrlKey)) return
          event.preventDefault()
          onSave()
        }}
      />
      <p>{note.text.length} characters</p>
    </div>
  )
}

const keyboardKeys: Readonly<Record<string, string>> = { Enter: '=', '=': '=', '/': '÷', '*': '×', '-': '−', Backspace: '⌫', Delete: 'C', ',': '.' }

export function CalculatorApp() {
  const [state, setState] = useState(cleared)

  function type(event: KeyboardEvent) {
    const key = keyboardKeys[event.key] ?? event.key
    // Enter on a focused key presses that key.
    if (event.metaKey || event.ctrlKey || (event.key === 'Enter' && event.target instanceof HTMLButtonElement) || !calculatorKeys.some((item) => item === key)) return
    event.preventDefault()
    setState((current) => press(current, key))
  }

  return (
    <div className="wdemo-calculator" data-autofocus tabIndex={-1} role="group" aria-label="Calculator keys" onKeyDown={type}>
      <p>{state.stored !== null && `${state.stored} ${state.operator}`}</p>
      <output data-long={state.display.length > 11}>{state.display}</output>
      <div>
        {calculatorKeys.map((key) => (
          <button key={key} type="button" data-kind={key === '=' ? 'equals' : /[\d.]/.test(key) ? 'digit' : 'action'} aria-label={{ C: 'Clear', '±': 'Change sign', '⌫': 'Delete last digit', '÷': 'Divide', '×': 'Multiply', '−': 'Subtract', '+': 'Add', '=': 'Equals' }[key as string] ?? key} onClick={() => setState(press(state, key))}>{key}</button>
        ))}
      </div>
    </div>
  )
}

const canvasSize = { width: 960, height: 600 }

export function Paint({ onSave }: { onSave: (src: string) => void }) {
  const id = useId()
  const canvas = useRef<HTMLCanvasElement>(null)
  const last = useRef<{ x: number, y: number } | null>(null)
  const [color, setColor] = useState<string>(penColors[4].color)
  const [size, setSize] = useState(10)

  function clear() {
    const context = canvas.current?.getContext('2d')
    if (!context) return
    context.fillStyle = '#ffffff'
    context.fillRect(0, 0, canvasSize.width, canvasSize.height)
  }

  // Without a background, a saved drawing would be transparent.
  useEffect(clear, [])

  function draw({ clientX, clientY }: PointerEvent, start = false) {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context || (!start && !last.current)) return
    const box = element.getBoundingClientRect()
    const point = { x: (clientX - box.left) / box.width * canvasSize.width, y: (clientY - box.top) / box.height * canvasSize.height }
    const from = last.current ?? point
    context.strokeStyle = color
    context.lineWidth = size
    context.lineCap = 'round'
    context.beginPath()
    context.moveTo(from.x, from.y)
    context.lineTo(point.x, point.y)
    context.stroke()
    last.current = point
  }

  const stop = () => { last.current = null }

  return (
    <div className="wdemo-paint">
      <div className="wdemo-tools">
        <fieldset>
          <legend className="sr-only">Color</legend>
          {penColors.map(({ name, color: value }) => (
            <label key={value} className="wdemo-swatch" style={{ background: value }}>
              <input type="radio" name={`${id}-color`} aria-label={name} checked={value === color} onChange={() => setColor(value)} />
            </label>
          ))}
        </fieldset>
        <label className="wdemo-size"><span className="sr-only">Brush size</span><input type="range" min={3} max={48} value={size} onChange={({ target }) => setSize(Number(target.value))} /></label>
        <button type="button" onClick={clear}><Eraser size={14} aria-hidden="true" />Clear</button>
        <button type="button" onClick={() => { if (canvas.current) onSave(canvas.current.toDataURL('image/png')) }}><Save size={14} aria-hidden="true" />Save</button>
      </div>
      <div className="wdemo-canvas">
        <canvas
          ref={canvas}
          {...canvasSize}
          role="img"
          aria-label="Drawing area"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            stop()
            draw(event, true)
          }}
          onPointerMove={draw}
          onPointerUp={stop}
          onPointerCancel={stop}
        />
      </div>
    </div>
  )
}

export function Files({ notes, pictures, onOpenNote, onWallpaper }: { notes: readonly Note[], pictures: readonly Picture[], onOpenNote: (note: Note) => void, onWallpaper: (name: string) => void }) {
  const [folder, setFolder] = useState<'Documents' | 'Pictures'>('Documents')

  return (
    <div className="wdemo-files">
      <nav aria-label="Folders">
        <button type="button" aria-current={folder === 'Documents'} onClick={() => setFolder('Documents')}><FileText size={16} aria-hidden="true" />Documents</button>
        <button type="button" aria-current={folder === 'Pictures'} onClick={() => setFolder('Pictures')}><Image size={16} aria-hidden="true" />Pictures</button>
      </nav>
      <div>
        <p>{folder === 'Documents' ? 'Open a note to keep writing.' : 'Pick a picture to put it on the desktop.'}</p>
        <ul>
          {folder === 'Documents'
            ? notes.map((note) => <li key={note.name}><button type="button" onClick={() => onOpenNote(note)}><FileText size={40} strokeWidth={1.2} aria-hidden="true" />{note.name}.txt</button></li>)
            : [
                ...pictures.map(({ name, src }) => <PictureFile key={name} name={name} onPick={onWallpaper}><img src={src} alt="" /></PictureFile>),
                ...wallpapers.map(({ name, art: Art }) => <PictureFile key={name} name={name} onPick={onWallpaper}><Art /></PictureFile>),
              ]}
        </ul>
      </div>
    </div>
  )
}

function PictureFile({ name, onPick, children }: { name: string, onPick: (name: string) => void, children: ReactNode }) {
  return <li><button type="button" aria-label={`Put ${name} on the desktop`} onClick={() => onPick(name)}><span className="wdemo-thumb">{children}</span>{name}</button></li>
}

function Choice<T extends string>({ title, value, options, onChange }: { title: string, value: T, options: readonly { value: T, label: string, picture?: ReactNode }[], onChange: (value: T) => void }) {
  const id = useId()
  return (
    <fieldset>
      <legend>{title}</legend>
      <div>
        {options.map((option) => (
          <label key={option.value} data-picture={Boolean(option.picture)}>
            <input type="radio" name={id} checked={option.value === value} onChange={() => onChange(option.value)} />
            {option.picture && <span className="wdemo-thumb">{option.picture}</span>}
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function SettingsApp({ look, pictures, onChange }: { look: Look, pictures: readonly Picture[], onChange: (changes: Partial<Look>) => void }) {
  return (
    <div className="wdemo-settings">
      <Choice
        title="Wallpaper"
        value={look.wallpaper}
        options={[
          ...wallpapers.map(({ name, art: Art }) => ({ value: name as string, label: name as string, picture: <Art /> })),
          ...pictures.map(({ name, src }) => ({ value: name, label: name, picture: <img src={src} alt="" /> })),
        ]}
        onChange={(wallpaper) => onChange({ wallpaper })}
      />
      <Choice title="Mode" value={look.dark ? 'dark' : 'light'} options={[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]} onChange={(mode) => onChange({ dark: mode === 'dark' })} />
      <Choice
        title="Accent color"
        value={look.accent}
        options={accents.map(({ name, color }) => ({ value: color as string, label: name, picture: <i style={{ background: color }} /> }))}
        onChange={(accent) => onChange({ accent })}
      />
      <Choice title="Taskbar" value={look.taskbar} options={[{ value: 'center', label: 'Center' }, { value: 'left', label: 'Left' }]} onChange={(taskbar) => onChange({ taskbar })} />
    </div>
  )
}

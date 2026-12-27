import { Calculator, Folder, NotebookText, Palette, Settings, type LucideIcon } from 'lucide-react'
import { DayFlower, Dunes, Hills, NightFlower } from './Wallpapers'

export type AppId = 'files' | 'notepad' | 'paint' | 'calculator' | 'settings'
export type WindowMode = 'normal' | 'full' | 'left' | 'right'

export interface DemoWindowState {
  app: AppId
  x: number
  y: number
  width: number
  height: number
  mode: WindowMode
  minimized: boolean
  z: number
}

export interface DemoApp {
  id: AppId
  name: string
  icon: LucideIcon
  color: string
  /** Size and place of the window when it opens. */
  start: Pick<DemoWindowState, 'x' | 'y' | 'width' | 'height'>
}

export const demoApps: readonly DemoApp[] = [
  { id: 'files', name: 'File Explorer', icon: Folder, color: '#b7791f', start: { x: 130, y: 36, width: 600, height: 380 } },
  { id: 'notepad', name: 'Notepad', icon: NotebookText, color: '#0b7fab', start: { x: 560, y: 130, width: 460, height: 330 } },
  { id: 'paint', name: 'Paint', icon: Palette, color: '#c2417c', start: { x: 230, y: 24, width: 640, height: 480 } },
  { id: 'calculator', name: 'Calculator', icon: Calculator, color: '#4b5563', start: { x: 760, y: 50, width: 300, height: 440 } },
  { id: 'settings', name: 'Settings', icon: Settings, color: '#3b5bdb', start: { x: 190, y: 40, width: 620, height: 460 } },
]

export const appById = (id: AppId) => demoApps.find((app) => app.id === id)!

export const wallpapers = [
  { name: 'Flower', art: DayFlower },
  { name: 'Night flower', art: NightFlower },
  { name: 'Hills', art: Hills },
  { name: 'Dunes', art: Dunes },
] as const

/** White text stays readable on each of them. */
export const accents = [
  { name: 'Blue', color: '#0067c0' },
  { name: 'Purple', color: '#8a3ab9' },
  { name: 'Orange', color: '#b93f0b' },
  { name: 'Green', color: '#107c41' },
] as const

export const penColors = [
  { name: 'Black', color: '#1d1f20' },
  { name: 'Red', color: '#e03131' },
  { name: 'Orange', color: '#f08c00' },
  { name: 'Green', color: '#2f9e44' },
  { name: 'Blue', color: '#1971c2' },
  { name: 'Purple', color: '#9c36b5' },
] as const

export type TaskId = 'note' | 'draw' | 'wallpaper' | 'snap'

/** `app` opens when the task is pressed. */
export const tasks: readonly { id: TaskId, label: string, app: AppId }[] = [
  { id: 'note', label: 'Write a note and save it', app: 'notepad' },
  { id: 'draw', label: 'Draw something and save it', app: 'paint' },
  { id: 'wallpaper', label: 'Change the wallpaper', app: 'settings' },
  { id: 'snap', label: 'Drag a window to the left or right edge', app: 'calculator' },
]

export const firstNote = 'Hello!\n\nThis is a real text box. Change it, press Save, then look in Documents.'

export const demoCopy = {
  title: 'It feels like Windows, because it is',
  description: 'Go ahead, use it. Open the Start menu, write a note, draw something.',
  tasks: 'Things to try',
  done: 'All done. You already know how to use it.',
  fullScreen: 'Full screen',
  sandbox: 'Try the full Windows 11 demo',
  note: 'This is a small demo we made for this page. What you make here stays in this tab and is gone when you close it.',
}

import type { IconType } from 'react-icons'
import { PiAppWindowDuotone, PiCloudDuotone, PiCpuDuotone, PiHammerDuotone } from 'react-icons/pi'
import { posts, type CategoryId, type Post } from './posts'

export const blogCopy = {
  title: 'The Shellter blog',
  description: 'Plain guides to cloud desktops, systems and hardware, and honest notes from building our own. Open a folder to see what is inside.',
  folders: 'Categories',
  all: 'All articles',
  back: 'All articles',
  more: 'Keep reading',
  sources: 'Sources',
  missing: { title: 'We could not find that article', description: 'It may have moved, or the link has a typo.' },
}

interface Category {
  id: CategoryId
  label: string
  description: string
  icon: IconType
  /** Tints the folder and the strip on its articles. */
  tone: string
}

export const categories: readonly Category[] = [
  { id: 'cloud', label: 'Cloud desktops', description: 'How a computer fits in a tab', icon: PiCloudDuotone, tone: '#5cb8ff' },
  { id: 'systems', label: 'Systems', description: 'Windows, macOS and Linux', icon: PiAppWindowDuotone, tone: '#ff9447' },
  { id: 'hardware', label: 'Hardware', description: 'CPU, memory and disk', icon: PiCpuDuotone, tone: '#45d483' },
  { id: 'building', label: 'Building Shellter', description: 'What we do and why', icon: PiHammerDuotone, tone: '#b98cf7' },
]

export const categoryOf = (post: Post) => categories.find(({ id }) => id === post.category)!

export const formatDate = (date: string) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

/** At 200 words a minute. */
export function readingMinutes({ sections }: Post) {
  const words = sections.flatMap(({ heading = '', text, points = [] }) => [heading, ...text, ...points]).join(' ').split(' ').length
  return Math.ceil(words / 200)
}

/** Articles of the same category first. */
export const relatedPosts = (post: Post) => posts
  .filter(({ slug }) => slug !== post.slug)
  .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
  .slice(0, 2)

// Adapted from File Card Collections by urmauur on 21st.dev: https://21st.dev/@urmauur/components/file-card-collections
import type { CSSProperties, ReactNode } from 'react'
import type { IconType } from 'react-icons'
import { fileColors } from './linuxData'

const lines = <path className="lfile-line" d="M8 13h20M8 20h14m4 0h12M8 27h22m4 0h8M8 34h12m4 0h14M8 41h16" />

/** What a file of this type looks like from far away, in a 56 x 72 sheet. */
const previews: Record<string, ReactNode> = {
  md: <><path className="lfile-mark" d="m11 10-2 10m7-10-2 10M8 13h10M7 17h10" /><path className="lfile-line" d="M24 15h20M8 28h32M8 35h24M8 42h30" /></>,
  csv: <><path className="lfile-fill" d="M8 10h40v8H8Z" /><path className="lfile-line" d="M8 10h40v34H8ZM8 18h40M8 27h40M8 35h40M21 10v34M35 10v34" /></>,
  png: <><rect className="lfile-line" x="8" y="10" width="40" height="32" rx="4" /><circle className="lfile-tone" cx="18" cy="20" r="4" /><path className="lfile-fill" d="m10 40 12-13 8 8 6-6 10 11Z" /></>,
  gz: <path className="lfile-zip" d="M28 4v44" />,
  sh: <><path className="lfile-mark" d="m9 12 5 4-5 4" /><path className="lfile-line" d="M20 20h14M8 29h28M8 36h18M8 43h24" /></>,
}

interface FileCardProps {
  type: string
  color?: string
  /** Shown on the sheet in place of a preview. */
  logo?: IconType
}

export function FileCard({ type, color = fileColors[type] ?? '#667079', logo: Logo }: FileCardProps) {
  return (
    <span className="lfile" style={{ '--tone': color } as CSSProperties} aria-hidden="true">
      <svg viewBox="0 0 56 72">
        <path className="lfile-sheet" d="M6 .5h34L55.500 16v50a5.500 5.500 0 0 1-5.500 5.500H6A5.500 5.500 0 0 1 .5 66V6A5.500 5.500 0 0 1 6 .5Z" />
        {!Logo && (previews[type] ?? lines)}
        <path className="lfile-fold" d="M40 .5V11a5 5 0 0 0 5 5h10.500Z" />
        {Logo && <Logo x="13" y="19" size="28" color={color} />}
      </svg>
      <span className="lfile-type">{type}</span>
    </span>
  )
}

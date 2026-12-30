import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { ArrowDown, ArrowUp, CornerDownLeft, Search } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { supportHref } from '../Support/supportData'
import { docsCopy as copy, groups, statusLabels } from './docsData'
import { guides } from './guides'
import { searchGuides } from './search'
import { toneOf } from './tone'

const searchKey = /Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘ K' : 'Ctrl K'

/** Every guide in one window: list on the left, the pointed guide on the right. Look after @vovalopuh13's Command Palette on 21st.dev; own code. */
export function GuideFinder() {
  const id = useId()
  const navigate = useNavigate()
  const field = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const searching = query.trim() !== ''
  const shown = useMemo(() => searching ? searchGuides(guides, query) : guides, [searching, query])
  const guide = shown[active]
  const sections = searching ? [{ id: 'results', label: copy.results, items: shown }] : groups.map((group) => ({ ...group, items: guides.filter((item) => item.group === group.id) }))

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey)) return
      event.preventDefault()
      field.current?.focus()
    }
    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])

  function search(value: string) {
    setQuery(value)
    setActive(0)
  }

  function press(event: ReactKeyboardEvent) {
    // Enter also confirms a word in Japanese and Chinese keyboards.
    if (event.nativeEvent.isComposing) return
    if (event.key === 'Escape') return search('')
    if (!guide) return
    if (event.key === 'Enter') return navigate(`/docs/${guide.slug}`)
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    const next = (active + (event.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length
    setActive(next)
    document.getElementById(`${id}-${shown[next].slug}`)?.scrollIntoView({ block: 'nearest' })
  }

  return (
    <div className="docs-finder" style={guide && toneOf(guide)}>
      <div className="docs-search" role="search">
        <Search size={20} aria-hidden="true" />
        <input
          ref={field}
          type="search"
          role="combobox"
          aria-label={copy.search}
          aria-expanded={shown.length > 0}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={guide && `${id}-${guide.slug}`}
          placeholder={copy.search}
          autoComplete="off"
          maxLength={80}
          value={query}
          onChange={({ target }) => search(target.value)}
          onKeyDown={press}
        />
        <kbd aria-hidden="true">{searchKey}</kbd>
      </div>
      <div className="docs-panes">
        <div className="docs-list">
          <div id={`${id}-list`} role="listbox" aria-label={copy.all}>
            {shown.length > 0 && sections.map((section) => (
              <div key={section.id} role="group" aria-labelledby={`${id}-${section.id}-label`}>
                <p id={`${id}-${section.id}-label`}>{section.label}</p>
                {section.items.map((item) => (
                  <Link
                    key={item.slug}
                    id={`${id}-${item.slug}`}
                    to={`/docs/${item.slug}`}
                    role="option"
                    tabIndex={-1}
                    aria-selected={item === guide}
                    style={toneOf(item)}
                    onPointerMove={() => setActive(shown.indexOf(item))}
                  >
                    <span className="docs-tile"><item.icon size={18} aria-hidden="true" /></span>
                    <span><strong>{item.title}</strong><small>{item.summary}</small></span>
                  </Link>
                ))}
              </div>
            ))}
          </div>
          {!guide && <p className="docs-none">{copy.none} <Link to={supportHref}>{copy.ask}</Link></p>}
        </div>
        {guide && (
          <div key={guide.slug} className="docs-peek" aria-hidden="true">
            <div><guide.icon size={52} strokeWidth={1.6} /></div>
            <strong>{guide.title}</strong>
            <p>{guide.summary}</p>
            <dl><dt>{copy.state}</dt><dd>{statusLabels[guide.status]}</dd></dl>
            <span>{copy.inside}</span>
            <ul>{guide.sections.map(({ heading }) => <li key={heading}>{heading}</li>)}</ul>
          </div>
        )}
      </div>
      <div className="docs-foot">
        <span role="status">{shown.length} {shown.length === 1 ? 'guide' : 'guides'}</span>
        <span aria-hidden="true"><kbd><ArrowUp size={14} /></kbd><kbd><ArrowDown size={14} /></kbd>{copy.move}<kbd><CornerDownLeft size={14} /></kbd>{copy.openHint}</span>
      </div>
    </div>
  )
}

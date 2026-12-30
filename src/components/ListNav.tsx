import { useState } from 'react'
import { CLUSTERS } from '../lib/clusters'
import type { ClusterId, LibraryBook } from '../types'
import { Icon } from './Icon'

interface Props {
  books: LibraryBook[]
  listName: (id: ClusterId) => string
  active: ClusterId | null
  onSelect: (id: ClusterId | null) => void
  onRename: (id: ClusterId, name: string) => void
}

/** Choose which list to look at. The open list can be renamed. */
export function ListNav({ books, listName, active, onSelect, onRename }: Props) {
  const [draft, setDraft] = useState<string | null>(null)

  const select = (id: ClusterId | null) => {
    setDraft(null)
    onSelect(id)
  }

  return (
    <nav className="lists" aria-label="Lists">
      <ul>
        <li data-active={active === null}>
          <button className="lists-open" aria-pressed={active === null} onClick={() => select(null)}>
            <span className="lists-name">all</span>
            <span className="lists-count">{books.length}</span>
          </button>
        </li>
        {CLUSTERS.map((id) => (
          <li key={id} data-active={active === id}>
            {active === id && draft !== null ? (
              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  onRename(id, draft.trim())
                  setDraft(null)
                }}
              >
                <input
                  autoFocus
                  aria-label={`New name for ${listName(id)}`}
                  maxLength={40}
                  value={draft}
                  onFocus={(event) => event.target.select()}
                  onChange={(event) => setDraft(event.target.value)}
                  onBlur={() => {
                    onRename(id, draft.trim())
                    setDraft(null)
                  }}
                  onKeyDown={(event) => event.key === 'Escape' && setDraft(null)}
                />
              </form>
            ) : (
              <>
                <button className="lists-open" aria-pressed={active === id} onClick={() => select(id)}>
                  <span className="lists-name">{listName(id)}</span>
                  <span className="lists-count">{books.filter((b) => b.cluster === id).length}</span>
                </button>
                {active === id && (
                  <button
                    className="lists-rename"
                    data-tip="rename"
                    aria-label={`Rename ${listName(id)}`}
                    onClick={() => setDraft(listName(id))}
                  >
                    <Icon name="edit" />
                  </button>
                )}
              </>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}

import { CLUSTERS } from '../lib/clusters'
import type { ClusterId, LibraryBook } from '../types'
import { Icon } from './Icon'

interface Props {
  book: LibraryBook
  listName: (id: ClusterId) => string
  onChange: (changes: Partial<Pick<LibraryBook, 'cluster' | 'note' | 'pages'>>) => void
  onRemove: () => void
}

/** Everything about a book that can be edited. */
export function BookFields({ book, listName, onChange, onRemove }: Props) {
  return (
    <div className="fields">
      <label data-tip="pages" data-tip-side="up">
        <input
          aria-label="Pages"
          inputMode="numeric"
          value={book.pages ?? ''}
          onChange={(event) =>
            onChange({ pages: Number(event.target.value.replace(/\D/g, '').slice(0, 4)) || null })
          }
        />
      </label>
      <label data-tip="list" data-tip-side="up">
        <select
          aria-label="List"
          value={book.cluster}
          onChange={(event) => onChange({ cluster: event.target.value as ClusterId })}
        >
          {CLUSTERS.map((id) => (
            <option key={id} value={id}>
              {listName(id)}
            </option>
          ))}
        </select>
      </label>
      <label data-tip="note" data-tip-side="up">
        <textarea
          aria-label="Note"
          rows={3}
          value={book.note}
          onChange={(event) => onChange({ note: event.target.value })}
        />
      </label>
      <button className="fields-remove" aria-label="Remove from library" data-tip="remove" data-tip-side="up" onClick={onRemove}>
        <Icon name="remove" />
      </button>
    </div>
  )
}

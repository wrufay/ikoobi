import { useEffect, useRef, useState } from 'react'
import { useBookSearch } from '../hooks/useBookSearch'
import { coverUrl } from '../lib/openLibrary'
import type { Book } from '../types'
import { Icon } from './Icon'

interface Props {
  libraryIds: Set<string>
  onAdd: (book: Book) => void
}

export function BookSearch({ libraryIds, onAdd }: Props) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const search = useBookSearch(query)

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [])

  return (
    <div
      className="search"
      ref={root}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          input.current?.focus()
          setOpen(false)
        }
      }}
    >
      <Icon name="search" />
      <input
        ref={input}
        className="search-input"
        type="search"
        aria-label="Search for a book"
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          setQuery(event.target.value)
          setOpen(true)
        }}
      />

      {open && search.status !== 'idle' && (
        <div className="search-panel">
          <p className="search-message" role="status">
            {search.status === 'loading' && '…'}
            {search.status === 'error' && 'couldn’t connect'}
            {search.status === 'done' && search.results.length === 0 && 'nothing found'}
          </p>
          {search.status === 'done' && (
            <ul className="search-results">
              {search.results.map((book) => {
                const added = libraryIds.has(book.id)
                return (
                  <li key={book.id} className="result">
                    <span className="result-cover">
                      {book.coverId && <img src={coverUrl(book.coverId, 'S')} alt="" />}
                    </span>
                    <span className="result-text">
                      <span className="result-title">{book.title}</span>
                      <span className="result-meta">
                        {book.author}
                        {book.year && `, ${book.year}`}
                      </span>
                    </span>
                    <button
                      className="button"
                      data-tip={added ? 'in your library' : 'add'}
                      data-tip-side="left"
                      aria-disabled={added}
                      aria-label={added ? `${book.title} is in your library` : `Add ${book.title} to library`}
                      onClick={() => !added && onAdd(book)}
                    >
                      <Icon name={added ? 'done' : 'add'} />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}

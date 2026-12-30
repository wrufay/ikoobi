import { useState, type CSSProperties } from 'react'
import { useSpineColour } from '../hooks/useSpineColour'
import { coverUrl } from '../lib/openLibrary'
import type { LibraryBook } from '../types'

interface Props {
  book: LibraryBook
  /** From lib/bookWidth. The same value for every book, so thickness can be compared. */
  pxPerPage: number
}

/**
 * A box with a cover, spine and pages. CSS decides how it is shown:
 * --turn is the angle (0deg faces the cover, 90deg the spine), --book-scale the size.
 * Purely visual, so whatever wraps it must supply the accessible name.
 */
export function Book3D({ book, pxPerPage }: Props) {
  const { spine, ink } = useSpineColour(book)
  // Open Library sometimes fails to serve a large cover it has in medium.
  const [size, setSize] = useState<'L' | 'M' | null>('L')
  return (
    <span
      className="book3d"
      aria-hidden="true"
      style={
        {
          '--pages': book.pages ?? 0,
          '--px-per-page': `${pxPerPage}px`,
          '--spine': spine,
          '--spine-ink': ink,
        } as CSSProperties
      }
    >
      <span className="book3d-body">
        <span className="book3d-shadow" />
        <span className="book3d-edge" />
        <span className="book3d-top" />
        <span className="book3d-spine">
          <span>{book.title}</span>
        </span>
        <span className="book3d-front">
          {book.coverId && size ? (
            <img
              src={coverUrl(book.coverId, size)}
              alt=""
              loading="lazy"
              onError={() => setSize(size === 'L' ? 'M' : null)}
            />
          ) : (
            <span className="book3d-title">
              <strong>{book.title}</strong>
              {book.author}
            </span>
          )}
        </span>
      </span>
    </span>
  )
}

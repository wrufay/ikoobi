import { useEffect, useRef, type CSSProperties } from 'react'
import type { LibraryBook } from '../types'
import { Book3D } from './Book3D'

export type View = 'grid' | 'shelf'

interface Props {
  book: LibraryBook
  view: View
  pxPerPage: number
  selected: boolean
  onSelect: () => void
}

/** One book in the library. On the shelf it shows its spine until it is selected. */
export function BookItem({ book, view, pxPerPage, selected, onSelect }: Props) {
  const item = useRef<HTMLLIElement>(null)

  useEffect(() => {
    if (selected) item.current?.scrollIntoView({ inline: 'center', block: 'nearest' })
  }, [selected])

  const pages = book.pages ? `${book.pages.toLocaleString()} pages` : 'No page count'
  return (
    <li
      ref={item}
      className="item"
      data-selected={selected}
      data-unsized={!book.pages}
      style={{ '--pages': book.pages ?? 0, '--px-per-page': `${pxPerPage}px` } as CSSProperties}
    >
      <button
        className="item-book"
        aria-pressed={selected}
        aria-label={`${book.title} by ${book.author}, ${pages}`}
        onClick={onSelect}
      >
        <Book3D book={book} pxPerPage={pxPerPage} />
      </button>
      {view === 'shelf' ? (
        <>
          <span className="item-ruler" />
          <span className="item-pages">{book.pages?.toLocaleString()}</span>
        </>
      ) : (
        <div className="item-caption">
          <h2>{book.title}</h2>
          <p>{book.author}</p>
        </div>
      )}
    </li>
  )
}

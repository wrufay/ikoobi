import { useState } from 'react'
import { Book3D } from './components/Book3D'
import { BookFields } from './components/BookFields'
import { BookItem, type View } from './components/BookItem'
import { BookSearch } from './components/BookSearch'
import { Icon } from './components/Icon'
import { ListNav } from './components/ListNav'
import { Snow } from './components/Snow'
import { ViewSwitch } from './components/ViewSwitch'
import { Welcome } from './components/Welcome'
import { useLibrary } from './hooks/useLibrary'
import { useSnow } from './hooks/useSnow'
import { useTheme } from './hooks/useTheme'
import { pxPerPage } from './lib/bookWidth'
import { CLUSTERS, DEFAULT_CLUSTER } from './lib/clusters'
import type { ClusterId } from './types'

const plural = (count: number, noun: string) => `${count.toLocaleString()} ${noun}${count === 1 ? '' : 's'}`

export function App() {
  const { theme, toggleTheme } = useTheme()
  const { snowing, toggleSnow } = useSnow()
  const { books, clusterNames, addBook, updateBook, removeBook, renameCluster } = useLibrary()
  const [active, setActive] = useState<ClusterId | null>(null)
  const [view, setView] = useState<View>('grid')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const scale = pxPerPage(books)
  const visible = active ? books.filter((b) => b.cluster === active) : books
  const selectedIndex = visible.findIndex((b) => b.id === selectedId)
  const selected = visible[selectedIndex]
  const listName = (id: ClusterId) => clusterNames[id] || String(CLUSTERS.indexOf(id) + 1)

  const step = (by: 1 | -1) => {
    const from = selectedIndex === -1 && by === -1 ? 0 : selectedIndex
    setSelectedId(visible[(from + by + visible.length) % visible.length].id)
  }

  const totalPages = visible.reduce((total, b) => total + (b.pages ?? 0), 0)

  return (
    <div className="window">
      <header className="chrome">
        <div className="transport">
          <button aria-label="Previous book" data-tip="previous book" disabled={visible.length < 2} onClick={() => step(-1)}>
            <svg viewBox="0 0 24 16" aria-hidden="true"><path d="M12 1v14L1 8zM23 1v14L12 8z" /></svg>
          </button>
          <button aria-label="Next book" data-tip="next book" disabled={visible.length < 2} onClick={() => step(1)}>
            <svg viewBox="0 0 24 16" aria-hidden="true"><path d="M1 1v14l11-7zM12 1v14l11-7z" /></svg>
          </button>
        </div>
        <div className="display">
          <h1>ikoobi</h1>
          {selected && <p>{selected.title}</p>}
        </div>
        <ViewSwitch view={view} onChange={setView} />
        <BookSearch
          libraryIds={new Set(books.map((b) => b.id))}
          onAdd={(book) => addBook(book, active ?? DEFAULT_CLUSTER)}
        />
      </header>

      <aside className="sidebar">
        <ListNav
          books={books}
          listName={listName}
          active={active}
          onSelect={setActive}
          onRename={renameCluster}
        />
        {selected && (
          <section className="selected" aria-label="Selected book">
            <div className="selected-book">
              <Book3D key={selected.id} book={selected} pxPerPage={scale} />
            </div>
            <p className="selected-title">{selected.title}</p>
            <p>
              {selected.author}
              {selected.year && `, ${selected.year}`}
            </p>
            <BookFields
              book={selected}
              listName={listName}
              onChange={(changes) => updateBook(selected.id, changes)}
              onRemove={() => removeBook(selected.id)}
            />
          </section>
        )}
      </aside>

      <main className="library" data-view={view}>
        {visible.length > 0 && (
          <ul className="items">
            {visible.map((book) => (
              <BookItem
                key={book.id}
                book={book}
                view={view}
                pxPerPage={scale}
                selected={book.id === selectedId}
                onSelect={() => setSelectedId(book.id === selectedId ? null : book.id)}
              />
            ))}
          </ul>
        )}
      </main>
      {snowing && <Snow />}

      <footer className="status">
        <p>
          {plural(visible.length, 'book')}, {plural(totalPages, 'page')}
        </p>
        <div className="status-buttons">
          <button aria-label="Snow" data-tip={snowing ? 'stop the snow' : 'let it snow'} data-tip-side="up" aria-pressed={snowing} onClick={toggleSnow}><Icon name="snow" /></button>
          <button aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'} data-tip={theme === 'dark' ? 'light mode' : 'dark mode'} data-tip-side="up" onClick={toggleTheme}><Icon name={theme === 'dark' ? 'light' : 'dark'} /></button>
        </div>
      </footer>

      <Welcome />
    </div>
  )
}

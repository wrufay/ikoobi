import type { Book, ClusterId, ClusterNames, LibraryBook } from '../types'
import { useLocalStorage } from './useLocalStorage'

export function useLibrary() {
  const [books, setBooks] = useLocalStorage<LibraryBook[]>('readingviz:books', [])
  const [clusterNames, setClusterNames] = useLocalStorage<ClusterNames>('readingviz:clusters', {})

  return {
    books,
    clusterNames,
    addBook: (book: Book, cluster: ClusterId) =>
      setBooks((all) =>
        all.some((b) => b.id === book.id) ? all : [{ ...book, cluster, note: '' }, ...all],
      ),
    updateBook: (id: string, changes: Partial<Pick<LibraryBook, 'cluster' | 'note' | 'pages'>>) =>
      setBooks((all) => all.map((b) => (b.id === id ? { ...b, ...changes } : b))),
    /** Only fills gaps, so a page count the user typed is never overwritten. */
    fillPages: (pages: Map<string, number | null>) =>
      setBooks((all) =>
        all.map((b) => (b.pages === undefined && pages.has(b.id) ? { ...b, pages: pages.get(b.id) } : b)),
      ),
    removeBook: (id: string) => setBooks((all) => all.filter((b) => b.id !== id)),
    renameCluster: (id: ClusterId, name: string) =>
      setClusterNames((names) => ({ ...names, [id]: name })),
  }
}

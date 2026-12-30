import { useEffect } from 'react'
import { fetchPageCounts } from '../lib/openLibrary'
import type { LibraryBook } from '../types'

/** Looks up page counts for books saved before the app stored them. */
export function usePageBackfill(
  books: LibraryBook[],
  onFound: (pages: Map<string, number | null>) => void,
) {
  const missing = books.filter((b) => b.pages === undefined).map((b) => b.id).join(' ')

  useEffect(() => {
    if (!missing) return
    const controller = new AbortController()
    fetchPageCounts(missing.split(' '), controller.signal)
      .then((pages) => {
        if (!controller.signal.aborted) onFound(pages)
      })
      .catch((error) => {
        // Left undefined, so the next visit tries again.
        if (!controller.signal.aborted) console.error('Could not look up page counts', error)
      })
    return () => controller.abort()
    // onFound is recreated every render but only calls stable state setters.
  }, [missing])
}

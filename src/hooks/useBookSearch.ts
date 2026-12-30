import { useEffect, useState } from 'react'
import { searchBooks } from '../lib/openLibrary'
import type { Book } from '../types'

type SearchState =
  | { status: 'idle' | 'loading' | 'error' }
  | { status: 'done'; results: Book[] }

const DEBOUNCE_MS = 350

export function useBookSearch(query: string) {
  const [state, setState] = useState<SearchState>({ status: 'idle' })
  const term = query.trim()

  useEffect(() => {
    if (term.length < 2) {
      setState({ status: 'idle' })
      return
    }
    setState({ status: 'loading' })
    const controller = new AbortController()
    const timer = setTimeout(() => {
      searchBooks(term, controller.signal)
        .then((results) => {
          if (!controller.signal.aborted) setState({ status: 'done', results })
        })
        .catch(() => {
          if (!controller.signal.aborted) setState({ status: 'error' })
        })
    }, DEBOUNCE_MS)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [term])

  return state
}

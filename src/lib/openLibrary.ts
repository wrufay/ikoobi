import type { Book } from '../types'

// Open Library is free and needs no API key. This is the only file that knows
// about it, so swapping the book source means changing only this file.
interface SearchDoc {
  key: string
  title: string
  author_name?: string[]
  first_publish_year?: number
  cover_i?: number
  number_of_pages_median?: number
}

export async function searchBooks(query: string, signal: AbortSignal): Promise<Book[]> {
  const params = new URLSearchParams({
    q: query,
    limit: '8',
    fields: 'key,title,author_name,first_publish_year,cover_i,number_of_pages_median',
  })
  const response = await fetch(`https://openlibrary.org/search.json?${params}`, { signal })
  if (!response.ok) throw new Error(`Open Library responded with ${response.status}`)
  const data: { docs: SearchDoc[] } = await response.json()
  return data.docs.map((doc) => ({
    id: doc.key,
    title: doc.title,
    author: doc.author_name?.[0] ?? 'Unknown author',
    year: doc.first_publish_year,
    coverId: doc.cover_i,
    pages: doc.number_of_pages_median ?? null,
  }))
}

export function coverUrl(coverId: number, size: 'S' | 'M' | 'L') {
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`
}

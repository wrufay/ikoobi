import type { LibraryBook } from '../types'

// See docs/book-width.md for the reasoning behind these numbers.

/** Normal scale: a 300-page book is 30px thick. */
const PX_PER_PAGE = 0.1

/** Widest a book may be drawn, so it fits the narrowest card. */
const MAX_WIDTH_PX = 180

/**
 * One scale for the whole library. If the longest book would not fit, every
 * book shrinks by the same factor, so widths always stay in proportion.
 * Always pass the full library, never a filtered list.
 */
export function pxPerPage(books: LibraryBook[]) {
  const longest = Math.max(0, ...books.map((b) => b.pages ?? 0))
  return longest * PX_PER_PAGE > MAX_WIDTH_PX ? MAX_WIDTH_PX / longest : PX_PER_PAGE
}

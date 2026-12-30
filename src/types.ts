export type ClusterId = 'prussian' | 'charcoal' | 'silver' | 'honeydew' | 'spruce'

/** A book as returned by search. */
export interface Book {
  id: string
  title: string
  author: string
  year?: number
  coverId?: number
  /** null: no known page count. */
  pages: number | null
}

/** A book on the map, with the user's own thinking attached. */
export interface LibraryBook extends Book {
  cluster: ClusterId
  note: string
}

export type ClusterNames = Partial<Record<ClusterId, string>>

import { useEffect, useState } from 'react'
import { clothColour, sampleCover, type SpineColour } from '../lib/coverColour'
import type { Book } from '../types'

export function useSpineColour(book: Book): SpineColour {
  const [sampled, setSampled] = useState<{ coverId: number; colour: SpineColour } | null>(null)
  const { coverId } = book

  useEffect(() => {
    if (!coverId) return
    let current = true
    sampleCover(coverId)
      .then((colour) => current && setSampled({ coverId, colour }))
      .catch(() => {}) // Keep the cloth colour.
    return () => {
      current = false
    }
  }, [coverId])

  return sampled && sampled.coverId === coverId ? sampled.colour : clothColour(book)
}

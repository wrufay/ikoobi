import type { Book } from '../types'
import { coverUrl } from './openLibrary'

export interface SpineColour {
  spine: string
  ink: string
}

// Book-cloth colours for books without a usable cover.
const CLOTH = [
  [122, 59, 52],
  [47, 74, 92],
  [91, 97, 70],
  [138, 106, 60],
  [75, 68, 83],
]

const cache = new Map<number, Promise<SpineColour>>()

function toSpine([r, g, b]: number[]): SpineColour {
  const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return { spine: `rgb(${r} ${g} ${b})`, ink: brightness > 0.55 ? '#1a1a1a' : '#ffffff' }
}

/** The same book always gets the same cloth. */
export function clothColour(book: Book): SpineColour {
  const sum = [...book.id].reduce((total, char) => total + char.charCodeAt(0), 0)
  return toSpine(CLOTH[sum % CLOTH.length])
}

/** Open Library has no spine images, so average the strip of cover next to the spine. */
export function sampleCover(coverId: number): Promise<SpineColour> {
  const cached = cache.get(coverId)
  if (cached) return cached

  const result = (async () => {
    const image = new Image()
    image.crossOrigin = 'anonymous'
    image.src = coverUrl(coverId, 'S')
    await image.decode()
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(image.naturalWidth * 0.12))
    canvas.height = image.naturalHeight
    const context = canvas.getContext('2d')!
    context.drawImage(image, 0, 0)
    const { data } = context.getImageData(0, 0, canvas.width, canvas.height)
    const total = [0, 0, 0]
    for (let i = 0; i < data.length; i += 4) for (let c = 0; c < 3; c++) total[c] += data[i + c]
    return toSpine(total.map((sum) => Math.round(sum / (data.length / 4))))
  })()
  cache.set(coverId, result)
  result.catch(() => cache.delete(coverId))
  return result
}

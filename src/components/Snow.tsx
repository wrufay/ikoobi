import type { CSSProperties } from 'react'

// \uFE0E asks for the plain text symbol instead of a colour emoji.
const SYMBOLS = ['❆\uFE0E', '˚', '⋆', '❄\uFE0E', '.', '✶\uFE0E', '˚']

const between = (min: number, max: number) => min + Math.random() * (max - min)

const FLAKES = Array.from({ length: 36 }, (_, i) => {
  const seconds = between(12, 26)
  return {
    symbol: SYMBOLS[i % SYMBOLS.length],
    style: {
      left: `${between(0, 100)}%`,
      fontSize: `${between(0.6, 1.3)}rem`,
      opacity: between(0.25, 0.7),
      animationDuration: `${seconds}s`,
      // A negative delay starts each flake partway down, so snow is already falling.
      animationDelay: `${-between(0, seconds)}s`,
      '--drift': `${between(-3, 3)}rem`,
    } as CSSProperties,
  }
})

export function Snow() {
  return (
    <div className="snow" aria-hidden="true">
      {FLAKES.map((flake, i) => (
        <span key={i} style={flake.style}>{flake.symbol}</span>
      ))}
    </div>
  )
}

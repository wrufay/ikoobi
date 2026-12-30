import { useEffect, useRef } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { Icon } from './Icon'

/** Shown until it is dismissed once, then never again in this browser. */
export function Welcome() {
  const [welcomed, setWelcomed] = useLocalStorage('readingviz:welcomed', false)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (dialog.current && !dialog.current.open) dialog.current.showModal()
  }, [])

  if (welcomed) return null

  // The browser handles Escape and keeping focus inside. Both ways out fire onClose.
  return (
    <dialog ref={dialog} className="welcome" aria-labelledby="welcome-title" onClose={() => setWelcomed(true)}>
      <h2 id="welcome-title">what will you read?</h2>
      <ul>
        <li><Icon name="search" />search for a book and add it</li>
        <li><Icon name="edit" />click it to jot down why</li>
        <li><Icon name="shelf" />line them up to compare lengths</li>
      </ul>
      <form method="dialog">
        <button className="button">start</button>
      </form>
    </dialog>
  )
}

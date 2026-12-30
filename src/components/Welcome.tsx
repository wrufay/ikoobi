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
      <img className="welcome-clip" src="/favicon-clip.png" alt="" />
      <h2 id="welcome-title">Welcome! <span aria-hidden="true">⋆✴︎˚｡⋆</span></h2>
      <p>Your books have been expecting you.</p>
      <ul>
        <li><Icon name="search" />Hunt down a book and bring it home</li>
        <li><Icon name="edit" />Click it and confess why you want it</li>
        <li><Icon name="shelf" />Line them up to see who’s chunkiest</li>
      </ul>
      <form method="dialog">
        <button className="button">Let’s go!</button>
      </form>
    </dialog>
  )
}

import { useLocalStorage } from './useLocalStorage'

/** On by default, unless the system asks for reduced motion. The button overrides both. */
export function useSnow() {
  const [saved, setSaved] = useLocalStorage<boolean | null>('readingviz:snow', null)
  const snowing = saved ?? !matchMedia('(prefers-reduced-motion: reduce)').matches

  return { snowing, toggleSnow: () => setSaved(!snowing) }
}

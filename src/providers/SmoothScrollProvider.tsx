import Lenis from 'lenis'
import { useEffect, type PropsWithChildren } from 'react'

export function SmoothScrollProvider({ children }: PropsWithChildren) {
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true })
    return () => lenis.destroy()
  }, [])

  return children
}

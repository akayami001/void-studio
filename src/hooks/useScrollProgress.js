import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function useScrollProgress() {
  const progress = useRef(0)

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      onUpdate: (self) => {
        progress.current = self.progress
      }
    })

    // Cleanup — kill trigger when component unmounts
    return () => trigger.kill()
  }, [])

  return progress
}

export default useScrollProgress
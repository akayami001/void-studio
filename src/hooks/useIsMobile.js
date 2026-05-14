// src/hooks/useIsMobile.js
import { useState, useEffect } from 'react'

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => {
    // Initial check — runs once on mount
    return window.innerWidth < 768 || navigator.maxTouchPoints > 0
  })

  useEffect(() => {
    function check() {
      setIsMobile(
        window.innerWidth < 768 || navigator.maxTouchPoints > 0
      )
    }
    window.addEventListener('resize', check, { passive: true })
    return () => window.removeEventListener('resize', check)
  }, [])

  return isMobile
}

export default useIsMobile
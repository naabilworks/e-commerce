import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useSmoothScroll() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    // Scroll to top saat navigasi ke halaman baru
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    // Scroll ke section saat ada hash (#collection, dll)
    const element = document.querySelector(hash)
    if (element) {
      const offset = 80 // tinggi navbar + padding
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }, [pathname, hash])
}
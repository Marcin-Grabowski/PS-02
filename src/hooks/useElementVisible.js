import { useEffect, useState } from 'react'

/** Czy element o podanym `id` jest choć częściowo widoczny w oknie (IntersectionObserver). */
export function useElementVisible(id) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = document.getElementById(id)
    if (!element) return
    const observer = new IntersectionObserver((entries) => setVisible(entries.at(-1).isIntersecting))
    observer.observe(element)
    return () => observer.disconnect()
  }, [id])

  return visible
}

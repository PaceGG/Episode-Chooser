import { useRef, useState, useEffect } from 'react'
export function useRail(count: number, editing: boolean) {
  const ref = useRef<HTMLDivElement>(null)
  const [limits, setLimits] = useState({ left: false, right: false })
  useEffect(() => {
    const rail = ref.current
    if (!rail) return
    const check = () =>
      setLimits({
        left: rail.scrollLeft > 1,
        right: rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 1,
      })
    const observer = new ResizeObserver(check)
    observer.observe(rail)
    rail.addEventListener('scroll', check)
    check()
    return () => {
      observer.disconnect()
      rail.removeEventListener('scroll', check)
    }
  }, [count, editing])
  function slide(step: number) {
    const rail = ref.current
    if (!rail) return
    const first = rail.children[0] as HTMLElement,
      second = rail.children[1] as HTMLElement
    rail.scrollBy({
      left: step * (second ? second.offsetLeft - first.offsetLeft : rail.clientWidth),
      behavior: 'smooth',
    })
  }
  return {
    ref,
    left: limits.left,
    right: limits.right,
    previous: () => slide(-1),
    next: () => slide(1),
  }
}

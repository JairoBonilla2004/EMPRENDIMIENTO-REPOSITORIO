import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

export function useNavigation() {
  const [current, setCurrent] = useState('inicio')
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section[id]'))
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    let scroll: Lenis | undefined
    let frame = 0
    const setup = () => {
      scroll?.destroy()
      scroll = reduce.matches ? undefined : new Lenis({
        autoRaf: true, lerp: 0.13, syncTouch: false,
        prevent: node => node.matches('textarea, select, [data-native-scroll]'),
      })
    }
    function update() {
      frame = 0
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const line = Math.max(88, window.innerHeight * 0.29)
      const section = atBottom ? sections.at(-1) : sections.findLast(el => el.getBoundingClientRect().top <= line)
      setCurrent(section?.id ?? 'inicio')
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.button || event.metaKey || event.shiftKey || event.altKey || event.ctrlKey) return
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link || !link.hash) return
      const section = document.getElementById(link.hash.slice(1))
      if (!section) return
      event.preventDefault()
      if (location.hash !== link.hash) history.pushState(null, '', link.hash)
      const focus = () => section.focus({ preventScroll: true })
      if (!scroll) {
        section.scrollIntoView()
        focus()
      } else {
        const distance = Math.abs(section.getBoundingClientRect().top)
        scroll.scrollTo(section, {
          duration: Math.min(1.25, 0.55 + distance / 6300),
          easing: t => 1 - (1 - t) ** 4,
          onComplete: focus,
        })
      }
    }
    const restore = () => {
      const target = document.getElementById(location.hash.slice(1))
      if (target) {
        if (scroll) scroll.scrollTo(target, { immediate: true })
        else target.scrollIntoView()
      }
      schedule()
    }
    setup()
    restore()
    const resize = new ResizeObserver(schedule)
    sections.forEach(section => resize.observe(section))
    reduce.addEventListener('change', setup)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('popstate', restore)
    document.addEventListener('click', navigate)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      reduce.removeEventListener('change', setup)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('popstate', restore)
      document.removeEventListener('click', navigate)
      scroll?.destroy()
    }
  }, [])
  return current
}

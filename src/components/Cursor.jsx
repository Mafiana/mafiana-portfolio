import { useEffect, useRef } from 'react'

export default function Cursor() {
  const cursorRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const ring = ringRef.current
    if (!cursor || !ring) return

    const move = (e) => {
      cursor.style.left = e.clientX + 'px'
      cursor.style.top = e.clientY + 'px'
      setTimeout(() => {
        ring.style.left = e.clientX + 'px'
        ring.style.top = e.clientY + 'px'
      }, 50)
    }

    const onEnter = () => {
      cursor.classList.add('hover')
      ring.classList.add('hover')
    }
    const onLeave = () => {
      cursor.classList.remove('hover')
      ring.classList.remove('hover')
    }

    document.addEventListener('mousemove', move)

    const interactives = () => document.querySelectorAll('a, button, .project-card, .service-item, .stat-item')
    const bind = () => {
      interactives().forEach((el) => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    }
    bind()

    // Re-bind when DOM changes (tabs etc.)
    const mo = new MutationObserver(bind)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', move)
      mo.disconnect()
    }
  }, [])

  return (
    <>
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  )
}

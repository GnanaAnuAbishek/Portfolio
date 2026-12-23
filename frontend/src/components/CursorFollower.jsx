import { useEffect, useRef, useState } from 'react'

const DESKTOP_POINTER_QUERY = '(hover: hover) and (pointer: fine) and (min-width: 761px)'

export default function CursorFollower() {
  const [enabled, setEnabled] = useState(false)
  const cursorRef = useRef(null)
  const ringRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_POINTER_QUERY)
    const updateEnabled = () => setEnabled(mediaQuery.matches)

    updateEnabled()
    mediaQuery.addEventListener('change', updateEnabled)
    return () => mediaQuery.removeEventListener('change', updateEnabled)
  }, [])

  useEffect(() => {
    if (!enabled) return undefined

    const cursor = cursorRef.current
    const ring = ringRef.current
    const dot = dotRef.current
    const target = { x: 0, y: 0 }
    const position = { x: 0, y: 0 }
    let frameId = null

    document.documentElement.classList.add('custom-cursor-active')

    const setPosition = (element, x, y) => {
      element.style.setProperty('--cursor-x', `${x}px`)
      element.style.setProperty('--cursor-y', `${y}px`)
    }

    const animate = () => {
      position.x += (target.x - position.x) * 0.18
      position.y += (target.y - position.y) * 0.18
      setPosition(dot, target.x, target.y)
      setPosition(ring, position.x, position.y)

      const distance = Math.hypot(target.x - position.x, target.y - position.y)
      if (distance > 0.1) {
        frameId = window.requestAnimationFrame(animate)
      } else {
        position.x = target.x
        position.y = target.y
        setPosition(ring, position.x, position.y)
        frameId = null
      }
    }

    const scheduleAnimation = () => {
      if (frameId === null) frameId = window.requestAnimationFrame(animate)
    }

    const updateHoverState = (targetElement) => {
      const element = targetElement instanceof Element ? targetElement : null
      const isProject = Boolean(element?.closest('.project-card'))
      const isInteractive = Boolean(element?.closest('a, button, [role="button"], input, select, textarea'))

      cursor.classList.toggle('is-project', isProject)
      ring.classList.toggle('is-interactive', isInteractive || isProject)
      ring.classList.toggle('is-project', isProject)
    }

    const handlePointerMove = (event) => {
      if (event.pointerType !== 'mouse') return

      target.x = event.clientX
      target.y = event.clientY
      cursor.classList.add('is-visible')
      updateHoverState(event.target)
      scheduleAnimation()
    }

    const handlePointerOver = (event) => updateHoverState(event.target)
    const handlePointerOut = (event) => updateHoverState(event.relatedTarget)
    const handleWindowBlur = () => cursor.classList.remove('is-visible')

    document.addEventListener('pointermove', handlePointerMove)
    document.addEventListener('pointerover', handlePointerOver)
    document.addEventListener('pointerout', handlePointerOut)
    window.addEventListener('blur', handleWindowBlur)

    return () => {
      document.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerover', handlePointerOver)
      document.removeEventListener('pointerout', handlePointerOut)
      window.removeEventListener('blur', handleWindowBlur)
      if (frameId !== null) window.cancelAnimationFrame(frameId)
      document.documentElement.classList.remove('custom-cursor-active')
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div className="custom-cursor" ref={cursorRef} aria-hidden="true">
      <div className="custom-cursor-ring" ref={ringRef}><span>VIEW</span></div>
      <div className="custom-cursor-dot" ref={dotRef} />
    </div>
  )
}

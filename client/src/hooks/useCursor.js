import { useEffect } from 'react'

export function useCursor() {
  useEffect(() => {
    const cursor = document.querySelector('.cursor')
    const trail  = document.querySelector('.cursor-trail')
    if (!cursor || !trail) return

    let tx = 0, ty = 0, cx = 0, cy = 0

    const move = (e) => {
      tx = e.clientX; ty = e.clientY
      cursor.style.left = tx + 'px'
      cursor.style.top  = ty + 'px'
    }

    const loop = () => {
      cx += (tx - cx) * 0.14
      cy += (ty - cy) * 0.14
      trail.style.left = cx + 'px'
      trail.style.top  = cy + 'px'
      requestAnimationFrame(loop)
    }

    document.addEventListener('mousemove', move)
    loop()
    return () => document.removeEventListener('mousemove', move)
  }, [])
}

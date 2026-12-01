import { useEffect, useRef } from 'react'

export default function useAnimatedCanvas(prepareScene) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    if (!context) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let drawScene
    let visible = false
    let frame = 0
    let elapsed = 0
    let previousTime = null

    function paint() {
      if (!drawScene) return

      context.clearRect(0, 0, width, height)
      drawScene(elapsed)
    }

    function resize() {
      width = canvas.clientWidth
      height = canvas.clientHeight
      if (!width || !height) return

      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      drawScene = prepareScene(context, width, height, getComputedStyle(canvas))
      paint()
    }

    function animate(time) {
      if (previousTime !== null) elapsed += Math.min((time - previousTime) / 1000, 0.05)
      previousTime = time
      paint()
      frame = requestAnimationFrame(animate)
    }

    function updateAnimation() {
      cancelAnimationFrame(frame)
      previousTime = null
      frame = visible && !motion.matches ? requestAnimationFrame(animate) : 0
    }

    const resizeObserver = new ResizeObserver(resize)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      updateAnimation()
    })

    resize()
    resizeObserver.observe(canvas)
    intersectionObserver.observe(canvas)
    motion.addEventListener('change', updateAnimation)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      motion.removeEventListener('change', updateAnimation)
    }
  }, [prepareScene])

  return canvasRef
}

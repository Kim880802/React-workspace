import { gsap } from 'gsap'

const waveWidth = 0.32

function setFont(context, style) {
  context.font = [style.fontWeight, style.fontSize, style.fontFamily].join(' ')
}

function fitText(context, text, maxWidth) {
  if (context.measureText(text).width <= maxWidth) return text
  if (context.measureText('…').width > maxWidth) return ''

  let visible = ''
  for (const character of text) {
    if (context.measureText(visible + character + '…').width > maxWidth) break
    visible += character
  }
  return visible + '…'
}

function rasterize(news, width, height, titleStyle, detailStyle) {
  const bitmap = document.createElement('canvas')
  bitmap.width = width
  bitmap.height = height
  const context = bitmap.getContext('2d', { willReadFrequently: true })
  if (!context) return null

  context.fillStyle = titleStyle.color
  context.textBaseline = 'middle'
  setFont(context, titleStyle)

  const centerY = height / 2
  const title = fitText(context, news.title, width)
  context.fillText(title, 0, centerY)

  if (title === news.title) {
    const detailX = context.measureText(title).width + (parseFloat(detailStyle.marginInlineStart) || 0)
    setFont(context, detailStyle)
    context.fillText(fitText(context, news.detail, width - detailX), detailX, centerY)
  }

  const pixels = context.getImageData(0, 0, width, height).data
  const particles = []
  let rightEdge = 0
  for (let y = 0; y < height; y += 2) {
    for (let x = 0; x < width; x += 2) {
      const alpha = pixels[(y * width + x) * 4 + 3] / 255
      if (alpha < 0.18) continue
      rightEdge = Math.max(rightEdge, x + 2)

      particles.push({
        x,
        y,
        alpha,
        driftX: gsap.utils.random(-28, 28),
        driftY: gsap.utils.random(-16, 16),
      })
    }
  }
  return { bitmap, particles, sweepDistance: rightEdge / (1 - waveWidth) }
}

export function animateNewsParticles(canvas, link, outgoing, incoming, onComplete) {
  const width = canvas?.parentElement?.clientWidth
  const height = canvas?.parentElement?.clientHeight
  if (!link || !width || !height || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    onComplete()
    return
  }

  const screen = canvas.getContext('2d')
  if (!screen) {
    onComplete()
    return
  }

  const titleStyle = getComputedStyle(link.querySelector('strong'))
  const detailStyle = getComputedStyle(link.querySelector('span'))
  const outgoingLine = rasterize(outgoing, width, height, titleStyle, detailStyle)
  const incomingLine = rasterize(incoming, width, height, titleStyle, detailStyle)
  if (!outgoingLine?.particles.length || !incomingLine?.particles.length) {
    onComplete()
    return
  }

  const scale = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.ceil(width * scale)
  canvas.height = Math.ceil(height * scale)
  screen.setTransform(scale, 0, 0, scale, 0, 0)
  screen.fillStyle = titleStyle.color

  function render(line, progress, assembling = false) {
    screen.clearRect(0, 0, width, height)
    const edgeProgress = assembling ? progress - waveWidth : progress
    const edge = progress === 1 ? width : Math.min(width, Math.max(0, edgeProgress * line.sweepDistance))
    const visibleX = assembling ? 0 : edge
    const visibleWidth = assembling ? edge : width - edge

    // Keep letters crisp outside the strip that is actively breaking up or assembling.
    if (visibleWidth > 0) {
      screen.drawImage(line.bitmap, visibleX, 0, visibleWidth, height, visibleX, 0, visibleWidth, height)
    }

    for (const { x, y, alpha, driftX, driftY } of line.particles) {
      const phase = (progress - x / line.sweepDistance) / waveWidth
      if (phase <= 0 || phase >= 1) continue

      const eased = assembling ? 1 - (1 - phase) ** 3 : phase ** 2
      const spread = assembling ? 1 - eased : eased
      const opacity = assembling ? Math.min(1, eased * 1.5) : 1 - eased
      const size = 1.8 - spread * 0.65
      screen.globalAlpha = alpha * opacity
      screen.fillRect(x + driftX * spread, y + driftY * spread, size, size)
    }
    screen.globalAlpha = 1
  }

  const dissolve = { progress: 0 }
  const assemble = { progress: 0 }
  canvas.hidden = false
  link.dataset.particles = 'true'
  render(outgoingLine, 0)

  const timeline = gsap.timeline({ onComplete })
    .to(dissolve, {
      progress: 1,
      duration: 0.5,
      ease: 'none',
      onUpdate: () => render(outgoingLine, dissolve.progress),
    })
    .to(assemble, {
      progress: 1,
      duration: 0.56,
      ease: 'none',
      onUpdate: () => render(incomingLine, assemble.progress, true),
    }, '>+=0.04')

  function finishOnResize() {
    timeline.progress(1)
  }

  window.addEventListener('resize', finishOnResize, { once: true })

  return () => {
    window.removeEventListener('resize', finishOnResize)
    timeline.kill()
    canvas.hidden = true
    delete link.dataset.particles
    screen.clearRect(0, 0, width, height)
  }
}

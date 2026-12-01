import { useCallback, useEffect } from 'react'
import { useReducedMotion, useSpring } from 'motion/react'
import useAnimatedCanvas from '../../hooks/useAnimatedCanvas.js'

const spring = { stiffness: 75, damping: 17, mass: 0.75 }

function createRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

function createShellParticle(y, angle, radius, random, sizeScale = 1) {
  const latitude = Math.sqrt(1 - y * y)

  return {
    x: Math.cos(angle) * latitude * radius,
    y: y * radius,
    z: Math.sin(angle) * latitude * radius,
    size: (0.56 + random() * 1.04) * sizeScale,
    light: random(),
    phase: random() * Math.PI * 2,
    tint: random() < 0.28 ? 1 : 0,
    screen: {},
  }
}

function createShell(count, seed, sizeScale) {
  const random = createRandom(seed)

  return Array.from({ length: count }, () => {
    const y = random() * 2 - 1
    const angle = random() * Math.PI * 2
    const radius = 0.975 + random() * 0.043
    return createShellParticle(y, angle, radius, random, sizeScale)
  })
}

function createRingShell(count) {
  const random = createRandom(1349)
  const ringCount = Math.round(Math.sqrt(count * Math.PI / 4))
  const particles = []

  for (let ring = 0; ring < ringCount; ring += 1) {
    const latitude = Math.PI * (ring + 0.5) / ringCount
    const y = Math.cos(latitude)
    const pointCount = Math.round(2 * ringCount * Math.sin(latitude))
    const offset = ring % 2 * 0.5

    for (let point = 0; point < pointCount; point += 1) {
      const angle = (point + offset) * Math.PI * 2 / pointCount
      particles.push(createShellParticle(y, angle, 1, random))
    }
  }

  return particles
}

function createOrbit() {
  const random = createRandom(5229)
  const count = 196

  return Array.from({ length: count }, (_, index) => {
    const progress = index / count
    const angle = progress * Math.PI * 2
    const distance = 1.27 + (random() - 0.5) * 0.041

    return {
      x: Math.cos(angle) * distance,
      y: (random() - 0.5) * 0.038,
      z: Math.sin(angle) * distance,
      progress,
      light: random(),
      screen: {},
    }
  })
}

function createCore() {
  const logo = document.getElementById('logo-chuangbo-mark')
  if (!logo) return []

  const bounds = logo.getBBox()
  const size = Math.max(bounds.width, bounds.height)
  if (!size) return []

  const centerX = bounds.x + bounds.width / 2
  const centerY = bounds.y + bounds.height / 2
  const shape = new Path2D()
  const transform = new DOMMatrix([1 / size, 0, 0, 1 / size, -centerX / size, -centerY / size])
  shape.addPath(new Path2D(logo.getAttribute('d')), transform)

  const sampler = document.createElement('canvas').getContext('2d')
  const random = createRandom(2213)
  const face = []
  const edge = []
  const back = []
  const steps = 57
  const halfDepth = 0.15

  function particle(x, y, z, sizeScale = 1) {
    const light = random()
    return {
      x, y, z,
      phase: random() * Math.PI * 2,
      size: (0.67 + light * 0.73) * sizeScale,
      light,
    }
  }

  for (let row = 0; row < steps; row += 1) {
    for (let column = 0; column < steps; column += 1) {
      const x = (column + 0.22 + random() * 0.56) / steps - 0.5
      const y = (row + 0.22 + random() * 0.56) / steps - 0.5
      if (!sampler.isPointInPath(shape, x, y)) continue

      face.push(particle(x, y, halfDepth + (random() - 0.5) * 0.016))
      if ((row + column) % 3 === 0) {
        back.push(particle(x, y, -halfDepth, 0.83))
      }
    }
  }

  // Follow the contours of the existing logo, including its cutouts.
  const length = logo.getTotalLength()
  const segments = Math.ceil(length / size * 44)
  const rows = 4

  for (let index = 0; index < segments; index += 1) {
    const point = logo.getPointAtLength((index + 0.5) * length / segments)
    const x = (point.x - centerX) / size
    const y = (point.y - centerY) / size

    for (let row = 0; row < rows; row += 1) {
      const depth = ((row + 0.35 + random() * 0.3) / rows * 2 - 1) * halfDepth
      edge.push(particle(x, y, depth, 0.88))
    }
  }

  return [
    { points: back, light: 0.17, opacity: 0.48 },
    { points: edge, light: 0.34, opacity: 0.78 },
    { points: face, light: 0.55, opacity: 1 },
  ]
}

function createCoreColors(styles) {
  const stops = ['--color-primary', '--color-accent', '--color-primary-light']
    .map((name) => styles.getPropertyValue(name).split(',').map(Number))
  const count = 15

  return Array.from({ length: count }, (_, index) => {
    const position = index / (count - 1) * (stops.length - 1)
    const stop = Math.min(stops.length - 2, Math.floor(position))
    const weight = position - stop
    const color = stops[stop].map((value, channel) =>
      Math.round(value + (stops[stop + 1][channel] - value) * weight),
    )

    return 'rgb(' + color.join(', ') + ')'
  })
}

function createRotation(yaw, pitch) {
  return {
    cosYaw: Math.cos(yaw),
    sinYaw: Math.sin(yaw),
    cosPitch: Math.cos(pitch),
    sinPitch: Math.sin(pitch),
  }
}

function project(point, rotation, result) {
  const { cosYaw, sinYaw, cosPitch, sinPitch } = rotation
  const sideways = point.x * sinYaw + point.z * cosYaw
  const depth = point.y * sinPitch + sideways * cosPitch
  const perspective = 3.9 / (3.9 - depth)

  result.x = (point.x * cosYaw - point.z * sinYaw) * perspective
  result.y = (point.y * cosPitch - sideways * sinPitch) * perspective
  result.depth = depth
  result.perspective = perspective
}

function easeInOut(time, start, duration) {
  const progress = Math.max(0, Math.min(1, (time - start) / duration))
  return progress * progress * (3 - 2 * progress)
}

function positionShell(particles, rotation, time, formation, scatter = 1) {
  for (const point of particles) {
    const screen = point.screen
    project(point, rotation, screen)
    const sparkle = Math.sin(point.phase + time * 1.18)
    const drift = 1 + sparkle * (0.009 + (1 - formation) * 0.115) * scatter
    screen.x *= drift
    screen.y *= drift

    const rim = Math.max(0, 1 - Math.abs(screen.depth))
    const keyLight = Math.max(0, -screen.x * 0.58 - screen.y * 0.55 + 0.38)
    const front = screen.depth > 0
    const center = Math.hypot(screen.x, screen.y) < 0.56
    const haze = 0.09 + rim ** 3 * keyLight * (0.37 + point.light * 0.49)
    const across = (screen.x - screen.y * 0.4 + 1.5) / 3
    const reveal = formation === 1 ? 1 : easeInOut(formation, Math.max(0, across) * 0.64, 0.34)
    screen.opacity = (haze + 0.06 * point.light) * (front && center ? 0.47 : 1) * (0.83 + sparkle * 0.17) * reveal
    screen.size = point.size * screen.perspective
  }
}

function drawShell(context, particles, colors, centerX, centerY, scale, opacity, front) {
  if (!opacity) return

  for (const point of particles) {
    const screen = point.screen
    if (!screen.opacity || (screen.depth > 0) !== front) continue

    context.globalAlpha = screen.opacity * opacity
    context.fillStyle = colors[point.tint]
    context.fillRect(
      centerX + screen.x * scale - screen.size / 2,
      centerY + screen.y * scale - screen.size / 2,
      screen.size,
      screen.size,
    )
  }
}

function positionOrbit(orbit, time, tilt, turn, formation) {
  const rotation = createRotation(0.42 + turn * 0.62 + time * 0.12, -0.37 + tilt * 0.5)
  const roll = -0.31 + turn * 0.12
  const cosRoll = Math.cos(roll)
  const sinRoll = Math.sin(roll)
  const head = (0.22 + time * 0.12) % 1

  for (const point of orbit) {
    const screen = point.screen
    project(point, rotation, screen)
    const { x, y } = screen
    screen.x = x * cosRoll - y * sinRoll
    screen.y = x * sinRoll + y * cosRoll

    const age = (head - point.progress + 1) % 1
    const trail = Math.max(0, 1 - age / 0.2) ** 2
    const offset = (point.progress + 0.74) % 1
    const reveal = formation === 1 ? 1 : easeInOut(formation, offset * 0.8, 0.2)
    screen.opacity = (0.24 + point.light * 0.17 + trail * 0.55) * reveal
    screen.size = (0.78 + point.light * 0.38 + trail * 1.32) * screen.perspective
  }
}

function drawOrbit(context, orbit, colors, centerX, centerY, scale, opacity, front) {
  for (const { screen } of orbit) {
    if (!screen.opacity || (screen.depth > 0) !== front) continue

    context.globalAlpha = screen.opacity * opacity
    context.fillStyle = colors[screen.opacity > 0.48 ? 0 : 1]
    context.beginPath()
    context.arc(centerX + screen.x * scale, centerY + screen.y * scale, screen.size / 2, 0, Math.PI * 2)
    context.fill()
  }
}

function drawCore(context, core, colors, centerX, centerY, radius, time, rotation, opacity) {
  if (!opacity) return

  const projected = {}
  const hover = Math.sin(time * 1.06) * radius * 0.052
  const scale = radius * 1.02
  const sweepCenter = Math.sin(time * 0.57 - 0.35) * 0.61

  for (const layer of core) {
    for (const point of layer.points) {
      project(point, rotation, projected)
      const shimmer = 0.94 + 0.06 * Math.sin(point.phase + time * 1.15)
      const keyLight = Math.max(0, -projected.y * 0.62 - projected.x * 0.32 + 0.35)
      const highlight = Math.max(0, 1 - Math.abs(projected.x + projected.y * 0.45 - sweepCenter) * 3.9) ** 2
      const depthLight = Math.min(0.1, Math.max(0, projected.depth * 0.21 + 0.035))
      const shade = Math.min(1, layer.light + keyLight * 0.18 + highlight * 0.28 + point.light * 0.1 + depthLight)
      const particleRadius = point.size * projected.perspective * (0.55 + highlight * 0.095)

      const alpha = Math.min(1, 0.46 + keyLight * 0.275 + highlight * 0.26 + point.light * 0.125)

      context.globalAlpha = alpha * shimmer * opacity * layer.opacity
      context.fillStyle = colors[Math.round(shade * (colors.length - 1))]
      context.beginPath()
      context.arc(centerX + projected.x * scale, centerY + hover + projected.y * scale, particleRadius, 0, Math.PI * 2)
      context.fill()
    }
  }
}

function prepareOrb(context, width, height, styles, tiltX, tiltY, reducedMotion) {
  const blue = styles.getPropertyValue('--color-primary')
  const violet = styles.getPropertyValue('--color-accent')
  const light = styles.getPropertyValue('--color-primary-light')
  const colors = [`rgb(${light})`, `rgb(${violet})`]
  const narrow = width < 680
  const centerX = narrow ? width * 0.83 : width / 2 + Math.min(width * 0.24, 400)
  const centerY = height * 0.51
  const radius = Math.min(height * 0.68, width * 0.39, 200)
  const shell = createRingShell(narrow ? 4500 : 7400)
  const outerShell = createShell(narrow ? 880 : 1480, 3427, 0.71)
  const orbit = createOrbit()
  const core = createCore()
  const coreColors = createCoreColors(styles)
  const brightness = narrow ? 0.82 : 1

  const glow = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius * 1.38)
  glow.addColorStop(0, `rgba(${blue}, 0.15)`)
  glow.addColorStop(0.68, `rgba(${violet}, 0.06)`)
  glow.addColorStop(1, `rgba(${blue}, 0)`)

  return (time) => {
    const shellEntrance = reducedMotion ? 1 : easeInOut(time, 0, 0.88)
    const outerEntrance = reducedMotion ? 1 : easeInOut(time, 0.16, 0.91)
    const coreEntrance = reducedMotion ? 1 : easeInOut(time, 0.24, 0.81)
    const orbitEntrance = reducedMotion ? 1 : easeInOut(time, 0.42, 0.77)
    const tilt = tiltX.get()
    const turn = tiltY.get()
    const shellRotation = createRotation(
      0.25 + time * 0.22 + turn - (1 - shellEntrance) * 0.62,
      -0.22 + tilt + Math.sin(time * 0.49) * 0.08,
    )
    const outerRotation = createRotation(-0.6 - time * 0.135 + turn * 0.82, -0.08 + tilt * 0.72)
    const coreRotation = createRotation(
      -0.29 + Math.sin(time * 0.63) * 0.52 + turn * 0.5 - (1 - coreEntrance) * 0.57,
      -0.17 + tilt * 0.5,
    )
    const scale = radius * (0.84 + shellEntrance * 0.16 + Math.sin(time * 0.72) * 0.018)
    const liftedY = centerY + (1 - shellEntrance) * radius * 0.08
    const coreScale = radius * (0.88 + coreEntrance * 0.12)

    context.globalAlpha = 0.24 + shellEntrance * 0.76
    context.fillStyle = glow
    context.fillRect(centerX - radius * 1.38, 0, radius * 2.76, height)

    const outerScale = scale * 1.145
    positionShell(shell, shellRotation, time, shellEntrance, 0.28)
    positionShell(outerShell, outerRotation, time, outerEntrance)
    positionOrbit(orbit, time, tilt, turn, orbitEntrance)

    drawOrbit(context, orbit, colors, centerX, liftedY, scale, brightness * 0.6, false)
    drawShell(context, outerShell, colors, centerX, liftedY, outerScale, brightness * outerEntrance * 0.44, false)
    drawShell(context, shell, colors, centerX, liftedY, scale, brightness * shellEntrance * 0.59, false)
    drawCore(context, core, coreColors, centerX, liftedY, coreScale, time, coreRotation, brightness * coreEntrance)
    drawShell(context, shell, colors, centerX, liftedY, scale, brightness * shellEntrance, true)
    drawShell(context, outerShell, colors, centerX, liftedY, outerScale, brightness * outerEntrance * 0.64, true)
    drawOrbit(context, orbit, colors, centerX, liftedY, scale, brightness * 0.95, true)
    context.globalAlpha = 1
  }
}

export default function PageTitleOrb() {
  const tiltX = useSpring(0, spring)
  const tiltY = useSpring(0, spring)
  const reducedMotion = useReducedMotion()
  const prepareScene = useCallback(
    (context, width, height, styles) => prepareOrb(context, width, height, styles, tiltX, tiltY, reducedMotion),
    [tiltX, tiltY, reducedMotion],
  )
  const canvas = useAnimatedCanvas(prepareScene)

  useEffect(() => {
    if (reducedMotion) return

    const area = canvas.current.parentElement

    function followPointer(event) {
      if (event.pointerType !== 'mouse') return

      const bounds = area.getBoundingClientRect()
      tiltX.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -0.44)
      tiltY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 0.58)
    }

    function resetTilt() {
      tiltX.set(0)
      tiltY.set(0)
    }

    area.addEventListener('pointermove', followPointer)
    area.addEventListener('pointerleave', resetTilt)
    return () => {
      area.removeEventListener('pointermove', followPointer)
      area.removeEventListener('pointerleave', resetTilt)
    }
  }, [canvas, reducedMotion, tiltX, tiltY])

  return <canvas ref={canvas} className="page-title-orb" aria-hidden="true" />
}

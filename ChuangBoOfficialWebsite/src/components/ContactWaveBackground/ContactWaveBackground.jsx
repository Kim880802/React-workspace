import useAnimatedCanvas from '../../hooks/useAnimatedCanvas.js'

function readColor(styles, name) {
  return styles.getPropertyValue(name).split(',').map(Number)
}

function createSurface(width, height, material) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')

  return { canvas, context, image: context.createImageData(width, height), material }
}

function renderSurface(surface, time) {
  const { image, context, material } = surface
  const { width, height, data } = image
  const { base, highlight, sheen, phase, crest, lift, thickness, opacity } = material
  const motion = time * 0.43 + phase
  const peak = crest + Math.sin(motion * 0.66) * 0.055

  data.fill(0)

  for (let x = 0; x < width; x += 1) {
    const progress = x / (width - 1)
    const fold = (progress - peak) / 0.25
    const arch = Math.exp(-fold * fold)
    const twist = Math.sin(progress * 7.5 - motion)
    const center = height * (0.94 - arch * lift + twist * 0.092 * progress)
    const halfWidth = Math.max(1, height * (0.035 + thickness * arch + 0.11 * progress) * (0.74 + twist * 0.24))
    const entrance = Math.min(1, progress / 0.48)
    const coverage = entrance * entrance * (3 - 2 * entrance) * opacity
    const reflection = 0.6 * Math.sin(progress * 5.8 - motion * 0.84 + 0.6)
    const top = Math.max(0, Math.ceil(center - halfWidth - 0.5))
    const bottom = Math.min(height, Math.floor(center + halfWidth + 0.5))

    for (let y = top; y < bottom; y += 1) {
      const cross = (y + 0.5 - center) / halfWidth
      const round = Math.sqrt(Math.max(0, 1 - cross * cross))
      const edge = Math.min(1, (1 - Math.abs(cross)) * halfWidth)
      const light = 0.14 + 0.61 * round + 0.1 * cross * twist
      const shine = Math.max(0, 1 - Math.abs(cross - reflection) * 1.68) ** 3 * (0.28 + 0.22 * arch)
      const grain = (((x * 367) ^ (y * 127) ^ (x * y * 13)) & 31) / 12 - 1.3
      const pixel = (y * width + x) * 4

      for (let channel = 0; channel < 3; channel += 1) {
        data[pixel + channel] = base[channel] + (highlight[channel] - base[channel]) * light
          + (sheen[channel] - highlight[channel]) * shine + grain
      }
      data[pixel + 3] = 255 * coverage * edge * (0.73 + 0.27 * round)
    }
  }

  context.putImageData(image, 0, 0)
}

function prepareWave(context, width, height, styles) {
  const blue = readColor(styles, '--color-primary')
  const deepBlue = readColor(styles, '--color-primary-dark')
  const lightBlue = readColor(styles, '--color-primary-light')
  const violet = readColor(styles, '--color-accent')
  const white = readColor(styles, '--color-white')
  const narrow = width < 680
  const start = width * (narrow ? 0.17 : 0.37)
  const span = width - start
  const textureWidth = Math.max(2, Math.min(860, Math.ceil(span)))
  const textureHeight = Math.max(2, Math.min(300, Math.ceil(height)))
  const surfaces = [
    createSurface(textureWidth, textureHeight, {
      base: deepBlue, highlight: violet, sheen: lightBlue,
      phase: 2.45, crest: 0.79, lift: 0.57, thickness: 0.34, opacity: 0.82,
    }),
    createSurface(textureWidth, textureHeight, {
      base: deepBlue, highlight: blue, sheen: lightBlue,
      phase: 4.25, crest: 0.57, lift: 0.31, thickness: 0.25, opacity: 0.74,
    }),
    createSurface(textureWidth, textureHeight, {
      base: violet, highlight: lightBlue, sheen: white,
      phase: 0.35, crest: 0.67, lift: 0.5, thickness: 0.22, opacity: narrow ? 0.7 : 0.88,
    }),
  ]
  let lastPaint = -Infinity

  return (time) => {
    if (time - lastPaint >= 1 / 36) {
      for (const surface of surfaces) renderSurface(surface, time)
      lastPaint = time
    }

    for (const surface of surfaces) {
      context.drawImage(surface.canvas, start, 0, span, height)
    }
  }
}

export default function ContactWaveBackground() {
  const canvas = useAnimatedCanvas(prepareWave)

  return <canvas ref={canvas} className="home-contact-wave" aria-hidden="true" />
}

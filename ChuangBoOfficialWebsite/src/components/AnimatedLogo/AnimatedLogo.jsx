import { useId, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'

gsap.registerPlugin(useGSAP)

const wordmarkRevealWidth = 124
const sweepStart = 0.36

export default function AnimatedLogo() {
  const id = useId()
  const revealId = id + '-reveal'
  const maskId = id + '-silhouette'
  const gradientId = id + '-light'
  const mark = useRef(null)
  const reveal = useRef(null)
  const light = useRef(null)

  useGSAP(() => {
    const motion = gsap.matchMedia()

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set(mark.current, { transformOrigin: '50% 50%' })

      gsap.timeline()
        .fromTo(mark.current, { y: 4, scale: 0.84, rotation: -12, opacity: 0 }, {
          y: 0,
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 0.52,
          ease: 'power3.out',
        }, 0)
        .fromTo(reveal.current, { attr: { width: 0 } }, {
          attr: { width: wordmarkRevealWidth },
          duration: 0.64,
          ease: 'power2.inOut',
        }, 0.14)
        .set(light.current, { opacity: 1 }, sweepStart)
        .fromTo(light.current, { x: 0 }, {
          x: 192,
          duration: 0.72,
          ease: 'sine.inOut',
        }, sweepStart)
        .set(light.current, { opacity: 0 })
    })

    return () => motion.revert()
  })

  return (
    <svg width="139.643" height="36" viewBox="0 0 139.643 36" aria-hidden="true">
      <defs>
        <clipPath id={revealId}>
          <rect ref={reveal} x="36" y="-4" width={wordmarkRevealWidth} height="44" transform="skewX(-16)" />
        </clipPath>
        <mask id={maskId} x="0" y="0" width="139.643" height="36" maskUnits="userSpaceOnUse" style={{ maskType: 'alpha' }}>
          <use href="#logo-chuangbo" width="139.643" height="36" />
        </mask>
        <linearGradient id={gradientId}>
          <stop offset="0" stopColor="#8fa8ff" stopOpacity="0" />
          <stop offset="0.38" stopColor="#8fa8ff" stopOpacity="0.55" />
          <stop offset="0.52" stopColor="#e5edff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#8fa8ff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g ref={mark}>
        <use href="#logo-chuangbo-mark" />
      </g>
      <g clipPath={`url(#${revealId})`}>
        <use href="#logo-chuangbo-wordmark" />
        <use href="#logo-chuangbo-english" />
      </g>
      <g mask={`url(#${maskId})`} pointerEvents="none">
        <g ref={light} opacity="0">
          <rect x="-30" y="-10" width="26" height="56" transform="skewX(-22)" fill={`url(#${gradientId})`} />
        </g>
      </g>
    </svg>
  )
}

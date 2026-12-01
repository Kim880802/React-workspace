import { useEffect, useRef, useState } from 'react'
import { animateNewsParticles } from './newsParticles.js'
import './SiteNewsBar.css'

const rotationInterval = 5000

export default function SiteNewsBar({ siteNews, isVisible, onClose }) {
  const [index, setIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const canvasRef = useRef(null)
  const linkRef = useRef(null)
  const { id, title, detail } = siteNews[index]

  useEffect(() => {
    if (!isVisible || isHovered || hasFocus) return

    let stopParticles
    const timer = window.setTimeout(() => {
      const nextIndex = (index + 1) % siteNews.length
      stopParticles = animateNewsParticles(
        canvasRef.current,
        linkRef.current,
        siteNews[index],
        siteNews[nextIndex],
        () => setIndex(nextIndex),
      )
    }, rotationInterval)

    return () => {
      window.clearTimeout(timer)
      stopParticles?.()
    }
  }, [hasFocus, index, isHovered, isVisible, siteNews])

  return (
    <section
      className="site-news-bar"
      aria-label="热门动态"
      data-open={isVisible}
      inert={!isVisible}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setHasFocus(true)}
      onBlur={() => setHasFocus(false)}
    >
      <div className="container site-news-inner">
        <svg className="site-news-badge" width="104" height="20" viewBox="0 0 104 20" aria-hidden="true">
          <use href="#icon-news-alert" />
        </svg>
        <div className="site-news-content">
          <a ref={linkRef} className="site-news-text" href={'/news-center/' + id} title={title + '　' + detail}>
            <strong>{title}</strong>
            <span>{detail}</span>
          </a>
          <canvas ref={canvasRef} className="site-news-particles" aria-hidden="true" hidden />
        </div>
        <button type="button" className="site-news-close" aria-label="关闭热门动态" onClick={onClose}>
          <svg width="14" height="14" viewBox="0 0 14.263 14.263" aria-hidden="true">
            <use href="#icon-close" />
          </svg>
        </button>
      </div>
    </section>
  )
}

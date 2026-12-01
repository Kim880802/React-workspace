import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import AnimatedLogo from '../AnimatedLogo/AnimatedLogo.jsx'
import SectionLink from '../SectionLink/SectionLink.jsx'
import SiteNewsBar from '../SiteNewsBar/SiteNewsBar.jsx'
import { siteSubmenus } from './siteSubmenus.js'
import './SiteNavigation.css'

function SiteSubmenu({ id, menu, path, isOpen, isInactive }) {
  return (
    <section
      id={id}
      className="site-submenu"
      aria-labelledby={id + '-title'}
      data-open={isOpen}
      data-inactive={isInactive}
      inert={!isOpen}
    >
      <div className="container site-submenu-inner">
        <div className="site-submenu-intro">
          <div>
            <h2 id={id + '-title'}>{menu.title}</h2>
            <p>{menu.description}</p>
          </div>
          <SectionLink href={path} label={'查看更多' + menu.title} />
        </div>
        <ul className="site-submenu-items">
          {menu.items.map(({ title, description, href }) => {
            const Card = href ? 'a' : 'div'
            const linkProps = href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {}

            return (
              <li key={title}>
                <Card className="site-submenu-card" {...linkProps}>
                  <span className="site-submenu-card-icon" aria-hidden="true">
                    <svg width="18" height="18" focusable="false">
                      <use href="#icon-digital-integration" />
                    </svg>
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </Card>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default function SiteNavigation({ items, siteNews, currentPath, activePath = currentPath, onNavigate }) {
  const submenuId = useId()
  const brandRef = useRef(null)
  const [showNews, setShowNews] = useState(true)
  const [openPath, setOpenPath] = useState(null)
  const [hoveredPath, setHoveredPath] = useState(null)
  const previewPath = openPath ?? hoveredPath
  const highlightedPath = previewPath ?? activePath
  const trackRef = useRef(null)
  const indicatorRef = useRef(null)
  const clickedPath = useRef(null)
  const previousPreviewPath = useRef(null)

  useLayoutEffect(() => {
    const track = trackRef.current
    const indicator = indicatorRef.current
    const label = Array.from(track.querySelectorAll('a'))
      .find((link) => link.getAttribute('href') === highlightedPath)
      ?.firstElementChild
    const shouldSlide = previewPath !== previousPreviewPath.current || clickedPath.current === currentPath
    previousPreviewPath.current = previewPath
    clickedPath.current = null

    if (!label) {
      indicator.getAnimations().forEach((animation) => animation.cancel())
      indicator.style.width = '0px'
      return
    }

    function positionIndicator(slide = false) {
      const bounds = label.getBoundingClientRect()
      const trackLeft = track.getBoundingClientRect().left
      const next = { width: bounds.width + 'px', transform: `translateX(${bounds.left - trackLeft}px)` }
      if (next.width === indicator.style.width && next.transform === indicator.style.transform) return

      const start = slide ? indicator.getBoundingClientRect() : null
      indicator.getAnimations().forEach((animation) => animation.cancel())
      Object.assign(indicator.style, next)

      if (start?.width && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        indicator.animate([
          { width: start.width + 'px', transform: `translateX(${start.left - trackLeft}px)` },
          next,
        ], { duration: 220, easing: 'ease' })
      }
    }

    positionIndicator(shouldSlide)
    const observer = new ResizeObserver(() => positionIndicator())
    observer.observe(track)
    observer.observe(label)
    return () => observer.disconnect()
  }, [currentPath, highlightedPath, items, previewPath])

  useLayoutEffect(() => {
    const track = trackRef.current
    const currentLink = track.querySelector('[aria-current]')
    if (!currentLink) return

    const nav = track.parentElement
    const visible = nav.getBoundingClientRect()
    const link = currentLink.getBoundingClientRect()
    if (link.right > visible.right) {
      nav.scrollLeft += link.right - visible.right
    } else if (link.left < visible.left) {
      nav.scrollLeft -= visible.left - link.left
    }
  }, [activePath])

  useEffect(() => {
    if (!openPath) return

    function closeOnEscape(event) {
      if (event.key === 'Escape') setOpenPath(null)
    }

    function closeOnHistoryChange() {
      setOpenPath(null)
    }

    window.addEventListener('keydown', closeOnEscape)
    window.addEventListener('popstate', closeOnHistoryChange)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('popstate', closeOnHistoryChange)
    }
  }, [openPath])

  function closeOnMouse(event) {
    if (event.pointerType === 'mouse') setOpenPath(null)
  }

  function closeNews() {
    setShowNews(false)
    brandRef.current?.focus({ preventScroll: true })
  }

  function handleMenuClick(event, path) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    event.preventDefault()
    setOpenPath(null)
    if (path === currentPath) return

    clickedPath.current = path
    onNavigate(path)
  }

  return (
    <header
      className="site-header"
      data-news-visible={showNews}
      onPointerLeave={closeOnMouse}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpenPath(null)
      }}
    >
      <div className="site-header-surface">
        <SiteNewsBar siteNews={siteNews} isVisible={showNews} onClose={closeNews} />
        <div className="container site-header-inner">
          <a className="site-brand" href="/" aria-label="创博首页" ref={brandRef}>
            <AnimatedLogo />
          </a>
          <nav
            className="site-nav-region"
            aria-label="主导航"
            onPointerLeave={() => setHoveredPath(null)}
          >
            <div className="site-nav-track" ref={trackRef}>
              <ul className="site-nav">
                {items.map(({ path, label }) => (
                  <li
                    key={path}
                    className="site-nav-item"
                    onPointerEnter={(event) => {
                      if (event.pointerType === 'mouse') setHoveredPath(path)
                    }}
                  >
                    <a
                      href={path}
                      aria-current={currentPath === path ? 'page' : activePath === path ? 'location' : undefined}
                      onPointerEnter={(event) => {
                        if (event.pointerType === 'mouse') setOpenPath(siteSubmenus[path] ? path : null)
                      }}
                      onClick={(event) => handleMenuClick(event, path)}
                    >
                      <span>{label}</span>
                    </a>
                    {siteSubmenus[path] && (
                      <button
                        type="button"
                        className="site-nav-disclosure"
                        aria-label={label + '二级菜单'}
                        aria-expanded={openPath === path}
                        aria-controls={submenuId + path.replace('/', '-')}
                        onClick={() => setOpenPath(openPath === path ? null : path)}
                      />
                    )}
                  </li>
                ))}
              </ul>
              <span className="site-nav-indicator" ref={indicatorRef} aria-hidden="true" />
            </div>
          </nav>
          <a className="site-contact" href="tel:087163603377">
            <svg width="30" height="30" aria-hidden="true">
              <use href="#icon-telephone" />
            </svg>
            <span className="site-contact-text">
              <span className="site-contact-label">联系电话</span>
              <span className="site-contact-number">0871-63603377</span>
            </span>
          </a>
        </div>
      </div>
      <div
        className="site-submenu-backdrop"
        aria-hidden="true"
        data-open={Boolean(openPath)}
        onPointerEnter={closeOnMouse}
        onPointerDown={() => setOpenPath(null)}
      />
      {Object.entries(siteSubmenus).map(([path, menu]) => (
        <SiteSubmenu
          key={path}
          id={submenuId + path.replace('/', '-')}
          menu={menu}
          path={path}
          isOpen={openPath === path}
          isInactive={openPath !== null && openPath !== path}
        />
      ))}
    </header>
  )
}

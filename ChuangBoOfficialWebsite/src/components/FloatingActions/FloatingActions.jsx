import { useEffect, useId, useRef, useState } from 'react'
import officialAccountQr from '../../assets/images/wechat-official-account-qr.png'
import ConsultationPanel from './ConsultationPanel.jsx'
import './FloatingActions.css'

export default function FloatingActions({ wechatQrSrc = officialAccountQr }) {
  const [consultationOpen, setConsultationOpen] = useState(false)
  const consultation = useRef(null)
  const consultationLink = useRef(null)
  const panelId = useId()
  const [showBackToTop, setShowBackToTop] = useState(() => window.scrollY > 0)

  useEffect(() => {
    function updateVisibility() {
      setShowBackToTop(window.scrollY > 0)
    }

    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  useEffect(() => {
    if (!consultationOpen) return

    function closeOnOutsidePress(event) {
      if (!consultation.current?.contains(event.target)) {
        setConsultationOpen(false)
      }
    }

    document.addEventListener('pointerdown', closeOnOutsidePress)
    return () => document.removeEventListener('pointerdown', closeOnOutsidePress)
  }, [consultationOpen])

  function handleConsultationClick(event) {
    const touch = event.nativeEvent.pointerType === 'touch' ||
      (event.detail > 0 && window.matchMedia('(hover: none)').matches)

    if (touch) {
      event.preventDefault()
      setConsultationOpen((open) => !open)
    }
  }

  function handleConsultationEscape(event) {
    if (event.key === 'Escape' && consultationOpen) {
      event.preventDefault()
      consultationLink.current.focus()
      setConsultationOpen(false)
    }
  }

  function scrollToTop() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' })
  }

  return (
    <div className="floating-actions" role="group" aria-label="页面快捷操作">
      <div
        ref={consultation}
        className="floating-actions-consult"
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') setConsultationOpen(true)
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse' && !event.currentTarget.querySelector(':focus-visible')) {
            setConsultationOpen(false)
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(':hover')) {
            setConsultationOpen(false)
          }
        }}
        onKeyDown={handleConsultationEscape}
      >
        <a
          ref={consultationLink}
          className="floating-actions-control"
          href="/about-chuangbo#about-contact"
          aria-label="咨询"
          aria-expanded={consultationOpen}
          aria-controls={panelId}
          onClick={handleConsultationClick}
          onFocus={(event) => {
            if (event.currentTarget.matches(':focus-visible')) setConsultationOpen(true)
          }}
        >
          <svg width="20" height="20" aria-hidden="true" focusable="false">
            <use href="#icon-consult" />
          </svg>
          <span className="floating-actions-consult-label">咨询</span>
        </a>
        <ConsultationPanel id={panelId} open={consultationOpen} wechatQrSrc={wechatQrSrc} />
      </div>
      {showBackToTop && (
        <button
          className="floating-actions-control floating-actions-back-to-top"
          type="button"
          aria-label="回到顶部"
          onClick={scrollToTop}
        >
          <svg width="16" height="16" aria-hidden="true" focusable="false">
            <use href="#icon-upper-apex-arrow" />
          </svg>
        </button>
      )}
    </div>
  )
}

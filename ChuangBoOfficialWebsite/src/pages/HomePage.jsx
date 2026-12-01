import { siteNews } from './NewsCenterPage.jsx'
import { useId, useLayoutEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import BrandButton from '../components/BrandButton/BrandButton.jsx'
import useAnimatedCanvas from '../hooks/useAnimatedCanvas.js'
import { smartDocumentAssistantCase } from './CaseStudiesPage.jsx'
import HomeContact from '../components/HomeContact/HomeContact.jsx'
import SectionLink from '../components/SectionLink/SectionLink.jsx'
import './HomePage.css'

gsap.registerPlugin(useGSAP)



const bannerHighlights = [
  { icon: 'icon-digital-integration', title: '行业AI应用', detail: '覆盖公文、纪检、警务与医疗场景' },
  { icon: 'icon-xinchuang-compatibility', title: '信创解决方案', detail: '提供国产化产品、应用适配与运维' },
  { icon: 'icon-software-licensing', title: '软件正版化', detail: '提供合规咨询、数字化监管与运维' },
  { icon: 'icon-information-security', title: '保密安全服务', detail: '提供系统集成、运行维护与安全保障' },
]

function HomeBanner() {
  return (
    <section className="home-banner" aria-labelledby="home-banner-title">
      <div className="container home-banner-inner">
        <div className="home-banner-copy">
          <p className="home-banner-label">AI 赋能专家</p>
          <h1 id="home-banner-title">
            以自研为根<br />
            让AI成为千行百业的<span>增长引擎</span>
          </h1>
          <p className="home-banner-subtitle">从方案到业务现场，全周期陪伴产业数字化升级</p>
          <BrandButton
            className="home-banner-cta"
            href="#core-products"
          >
            了解详情
          </BrandButton>
        </div>
      </div>

      <div className="home-banner-highlights">
        <ul className="container home-banner-highlights-list">
          {bannerHighlights.map(({ icon, title, detail }) => (
            <li key={title} className="home-banner-highlight">
              <svg className="home-banner-icon" width="24" height="24" aria-hidden="true" focusable="false">
                <use href={'#' + icon} />
              </svg>
              <strong>{title}</strong>
              <p>{detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const products = [
  {
    title: '智文睿见',
    label: '01 / AI DOCUMENT',
    description: '基于国产大模型的公文智能拟稿、公文智能校对、排版、会议助手一体化产品，助力党政机关文档处理效率提升10倍以上。',
    tags: ['智能拟稿', '文稿校对', '智能排版生成'],
  },
  {
    title: '智巡睿见',
    label: '02 AI DOCUMENT',
    description: '基于人工智能与大数据技术打造的巡视巡察一体化平台，灵活适配各类数据接入模式，覆盖“巡前、巡中、巡后”全流程，助力监督机构精准发现问题、提升监督质效。',
    tags: ['数据管理', '分析中心'],
  },
  {
    title: '智谈睿见',
    label: '03 AI DOCUMENT',
    description: '基于AI与大模型技术打造的走读式谈话智能辅助系统，贯穿谈话前、中、后全流程，全方位保障谈话工作的高效、规范与安全。',
    tags: ['谈话登记', '谈话管控'],
  },
  {
    title: '智析睿见',
    label: '04 AI DOCUMENT',
    description: '依托国产大模型与智能知识库，构建集智能问答、内容生成、知识检索及业务辅助于一体的综合性AI应用平台，为党政机关提供便捷、精准、高效的智能化服务。',
    tags: ['数据分析', '智能检索', '文件处理'],
  },
]

const productCount = products.length
const trackProducts = [...products, ...products, ...products]

function ProductCardContent({ product }) {
  const { title, label, description, tags } = product

  return (
    <div className="core-products-card-layout">
      <div>
        <p className="core-products-sequence" lang="en">{label}</p>
        <h3>{title}</h3>
        <p className="core-products-description">{description}</p>
        <ul className="core-products-tags">
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <BrandButton
          className="core-products-detail-link"
          href="/products-and-services"
        >
          了解详情
        </BrandButton>
      </div>
      <div className="core-products-media">
        <span className="core-products-media-tag">智能办公</span>
        <div className="core-products-image-slot core-products-image-slot--back" aria-hidden="true" />
        <div className="core-products-image-slot core-products-image-slot--front" aria-hidden="true" />
      </div>
    </div>
  )
}

function animateMediaEntrance(card, onComplete) {
  const images = card.querySelectorAll('.core-products-image-slot')
  const front = card.querySelector('.core-products-image-slot--front')
  const tag = card.querySelector('.core-products-media-tag')
  const layers = [...images, tag]

  gsap.set(layers, { opacity: 0 })
  return gsap.timeline({ onComplete })
    .fromTo(layers, {
      '--product-entry-x': '48px',
      '--product-entry-y': '-40px',
      opacity: 0,
    }, {
      '--product-entry-x': '0px',
      '--product-entry-y': '0px',
      opacity: 1,
      duration: 0.5,
      stagger: 0.24,
      ease: 'back.out(1.65)',
      clearProps: '--product-entry-x,--product-entry-y,opacity',
    }, 0.06)
    .fromTo(front, {
      '--product-glint-x': '180%',
      '--product-glint-opacity': 0.82,
    }, {
      '--product-glint-x': '-70%',
      '--product-glint-opacity': 0,
      duration: 0.27,
      ease: 'sine.out',
      clearProps: '--product-glint-x,--product-glint-opacity',
    }, 0.43)
}

function CoreProductsTabs() {
  const id = useId()
  const buttons = useRef([])
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const animationRef = useRef(null)
  const mediaAnimations = useRef(new Map())
  const targetIndex = useRef(null)
  const settledIndex = useRef(0)
  const queuedIndex = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [indicatorIndex, setIndicatorIndex] = useState(0)
  const nextIndex = (activeIndex + 1) % productCount

  function slideOffset(position) {
    const track = trackRef.current
    return track.children[position].getBoundingClientRect().left - track.getBoundingClientRect().left
  }

  useGSAP(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    let width = viewport.clientWidth

    const align = () => gsap.set(track, {
      x: -slideOffset(productCount + settledIndex.current),
      force3D: true,
    })
    align()

    const observer = new ResizeObserver(() => {
      if (viewport.clientWidth === width) return
      width = viewport.clientWidth
      if (animationRef.current) animationRef.current.progress(1)
      else align()
    })
    observer.observe(viewport)

    return () => {
      observer.disconnect()
      animationRef.current?.kill()
      for (const animation of mediaAnimations.current.values()) {
        animation.progress(1).kill()
      }
      mediaAnimations.current.clear()
      animationRef.current = null
      targetIndex.current = null
      queuedIndex.current = null
      for (const card of track.querySelectorAll('[data-media-pending]')) {
        delete card.dataset.mediaPending
      }
      track.inert = false
      delete viewport.dataset.sliding
    }
  }, { scope: viewportRef })

  useLayoutEffect(() => {
    if (animationRef.current) return

    // Restore the preview clamp only after React updates which card is the preview.
    trackRef.current.inert = false
    delete viewportRef.current.dataset.sliding
  }, [activeIndex])

  function selectProduct(index) {
    if (animationRef.current) {
      queuedIndex.current = index
      return
    }

    const currentIndex = settledIndex.current
    if (index === currentIndex) return

    const track = trackRef.current
    const viewport = viewportRef.current
    const forward = (index - currentIndex + productCount) % productCount
    const step = forward <= productCount / 2 ? forward : forward - productCount
    const position = productCount + currentIndex + step
    const destination = track.children[position]
    const settledPosition = productCount + index
    const settledCard = track.children[settledPosition]
    const initialWidth = viewport.clientWidth
    const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function settle() {
      if (!animate || position !== settledPosition || viewport.clientWidth !== initialWidth) {
        gsap.set(track, { x: -slideOffset(settledPosition), force3D: true })
      }
      settledIndex.current = index
      setActiveIndex(index)
      animationRef.current = null
      targetIndex.current = null

      const queued = queuedIndex.current
      queuedIndex.current = null
      const hasNext = queued !== null && queued !== index
      if (animate && !hasNext) {
        const entrance = animateMediaEntrance(settledCard, () => mediaAnimations.current.delete(settledCard))
        mediaAnimations.current.set(settledCard, entrance)
      }

      for (const card of track.querySelectorAll('[data-media-pending]')) {
        if (!hasNext || card !== settledCard) delete card.dataset.mediaPending
      }
      if (hasNext) selectProduct(queued)
    }

    setIndicatorIndex(index)

    if (!animate) {
      mediaAnimations.current.get(settledCard)?.progress(1).kill()
      settle()
      return
    }

    destination.dataset.mediaPending = 'true'
    settledCard.dataset.mediaPending = 'true'
    mediaAnimations.current.get(settledCard)?.progress(1).kill()
    viewport.dataset.sliding = 'true'
    track.inert = true
    targetIndex.current = index
    animationRef.current = gsap.to(track, {
      x: -slideOffset(position),
      duration: 0.86,
      ease: 'power4.out',
      force3D: true,
      onComplete: settle,
    })
  }

  function selectRelative(step) {
    const from = queuedIndex.current ?? targetIndex.current ?? settledIndex.current
    selectProduct((from + step + productCount) % productCount)
  }

  function selectAndFocus(index) {
    selectProduct(index)
    buttons.current[index]?.focus({ preventScroll: true })
  }

  function handleKeyDown(event, index) {
    const last = productCount - 1
    const targets = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    }
    const next = targets[event.key]
    if (typeof next !== 'number') return

    event.preventDefault()
    selectAndFocus(next)
  }

  return (
    <div className="container core-products-tabs">
      <div className="core-products-carousel">
        <div className="core-products-viewport" ref={viewportRef}>
          <div className="core-products-track" ref={trackRef}>
            {trackProducts.map((product, position) => {
              const index = position % productCount
              const isMainCopy = position >= productCount && position < productCount * 2
              const isSelected = isMainCopy && index === activeIndex

              return (
                <div
                  key={position}
                  id={isMainCopy ? id + '-panel-' + index : undefined}
                  className="core-products-card core-products-panel"
                  role={isMainCopy ? 'tabpanel' : undefined}
                  aria-labelledby={isMainCopy ? id + '-tab-' + index : undefined}
                  aria-hidden={!isSelected}
                  inert={!isSelected}
                  tabIndex={isSelected ? 0 : undefined}
                  data-preview={position === productCount + activeIndex + 1}
                >
                  <ProductCardContent product={product} />
                </div>
              )
            })}
          </div>
        </div>
        <div
          className="core-products-peek"
          role="button"
          tabIndex={0}
          aria-label={'查看' + products[nextIndex].title}
          aria-controls={id + '-panel-' + nextIndex}
          onClick={() => selectAndFocus(nextIndex)}
          onKeyDown={(event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return
            event.preventDefault()
            if (!event.repeat) selectAndFocus(nextIndex)
          }}
        />
      </div>
      <div className="core-products-controls">
        <button
          type="button"
          className="core-products-arrow core-products-arrow--previous"
          aria-label="上一款产品"
          onClick={() => selectRelative(-1)}
        >
          <svg width="18" height="13" aria-hidden="true" focusable="false">
            <use href="#icon-arrow" />
          </svg>
        </button>
        <div className="core-products-tablist" role="tablist" aria-label="核心产品">
          {products.map(({ title }, index) => (
            <button
              key={title}
              ref={(button) => { buttons.current[index] = button }}
              id={id + '-tab-' + index}
              type="button"
              aria-label={title}
              className="core-products-tab"
              role="tab"
              aria-selected={index === activeIndex}
              data-current={index === indicatorIndex}
              aria-controls={id + '-panel-' + index}
              tabIndex={index === activeIndex ? 0 : -1}
              onClick={() => selectProduct(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            />
          ))}
        </div>
        <button
          type="button"
          className="core-products-arrow"
          aria-label="下一款产品"
          onClick={() => selectRelative(1)}
        >
          <svg width="18" height="13" aria-hidden="true" focusable="false">
            <use href="#icon-arrow" />
          </svg>
        </button>
      </div>
    </div>
  )
}

const desktopQuery = '(min-width: 64rem) and (any-pointer: fine)'
const practices = [
  {
    id: 'digital-government',
    title: '数字政务协同',
    description: '聚焦党政机关日常办公场景，以大模型技术赋能公文起草、智能审校与合规审查，全面提升政务运转效能与规范化水平。',
    metrics: [
      '公文审校效率提升85%',
      '格式排版规范准确率99%',
      '起草耗时大幅缩短70%',
    ],
  },
  {
    id: 'intelligent-inspection',
    title: '智慧巡视巡察',
    description: '打通巡前、巡中、巡后业务闭环，通过多源数据融合与智能分析研判，精准定位问题线索，全面赋能监督执纪工作提质增效。',
    metrics: [
      '发现问题效率提升75%',
      '整改跟踪完成率95%',
      '报告撰写时间缩短60%',
    ],
  },
  {
    id: 'disciplinary-investigation',
    title: '纪检监察办案',
    description: '聚焦审查调查谈话核心场景，将AI深度融入谈话全流程，提供智能策略辅助、全程实时记录与安全风险预警，筑牢办案安全底线。',
    metrics: [
      '录音转写准确率98%',
      '异常风险实时预警100%',
      '笔录整理时间节省80%',
    ],
  },
]

function IndustryPracticesAccordion() {
  const id = useId()
  const accordionRef = useRef(null)
  const [selectedIndex, setSelectedIndex] = useState(null)
  const activeIndex = selectedIndex ?? 0

  useGSAP(() => {
    if (selectedIndex === null || !window.matchMedia(desktopQuery).matches
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const card = accordionRef.current.children[selectedIndex]
    const details = card.querySelectorAll('[data-entrance]')

    gsap.timeline()
      .fromTo(card.querySelector('.industry-practice-sheen'),
        { xPercent: -110, opacity: 0.8 },
        { xPercent: 110, opacity: 0, duration: 0.9, ease: 'power2.inOut' })
      .fromTo(details,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.44, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity' },
        0.24)
  }, { scope: accordionRef, dependencies: [selectedIndex], revertOnUpdate: true })

  function selectCard(index) {
    if (index !== activeIndex) setSelectedIndex(index)
  }

  return (
    <div className="container industry-practices">
      <div className="industry-practices-accordion" data-active-index={activeIndex} ref={accordionRef}>
        {practices.map(({ id: practiceId, title, description, metrics }, index) => {
          const isActive = index === activeIndex
          const contentId = id + '-' + practiceId

          return (
            <article
              key={practiceId}
              className={'industry-practice-card industry-practice-card--' + practiceId}
              data-active={isActive}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse' && window.matchMedia(desktopQuery).matches) {
                  selectCard(index)
                }
              }}
            >
              <div className="industry-practice-sheen" aria-hidden="true" />
              <div className="industry-practice-inner">
                <div className="industry-practice-heading">
                  <h3>
                    <span className="industry-practice-static-title">{title}</span>
                    <button
                      type="button"
                      className="industry-practice-toggle"
                      aria-controls={contentId}
                      aria-expanded={isActive}
                      onClick={() => selectCard(index)}
                    >
                      {title}
                      <span className="industry-practice-toggle-icon" aria-hidden="true" />
                    </button>
                  </h3>
                  <span className="industry-practice-badge" data-entrance>解决方案</span>
                </div>
                <div className="industry-practice-content" id={contentId}>
                  <p>{description}</p>
                  <div className="industry-practice-details">
                    <ul className="industry-practice-metrics">
                      {metrics.map((metric) => (
                        <li key={metric} data-entrance>
                          <span className="industry-practice-metric-icon" aria-hidden="true" />
                          {metric}
                        </li>
                      ))}
                    </ul>
                    <BrandButton
                      href="/solutions"
                      className="industry-practice-detail-link"
                      data-entrance
                    >
                      了解详情
                    </BrandButton>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

const officeDescription = '围绕公文处理、系统协同及信创适配提供支持，聚焦党政机关日常办公场景，以大模型技术赋能公文起草、智能审校与合规⋯'
const workflowDescription = '面向监察执法与组合泡理场展，提供线索管理、智能研判、问期处置及全过他监用的鼓字化解决方案。'

const caseStudies = [
  {
    title: smartDocumentAssistantCase.title,
    description: officeDescription,
    layout: 'featured',
    href: smartDocumentAssistantCase.path,
  },
  {
    title: '政协信创协同办公系统项目',
    description: officeDescription,
    layout: 'wide',
  },
  {
    title: '智能模型与辅助分析',
    description: workflowDescription,
    layout: 'compact',
  },
  {
    title: '业务流程编辑与任务协同',
    description: workflowDescription,
    layout: 'compact',
  },
]

function CaseStudiesGrid() {
  return (
    <div className="container case-studies-grid">
      {caseStudies.map(({ title, description, layout, href }, index) => (
        <article key={title} className={'case-study-card case-study-card--' + layout}>
          <span className="case-study-badge">热门案例 {String(index + 1).padStart(2, '0')}</span>
          <h3>{title}</h3>
          <p>{description}</p>
          {href && (
            <BrandButton
              href={href}
              className="case-study-detail-link"
            >
              了解详情
            </BrandButton>
          )}
        </article>
      ))}
    </div>
  )
}

const logoFiles = import.meta.glob('../assets/images/brand-*.svg', {
  eager: true,
  import: 'default',
  query: '?url',
})

const brands = [
  ['brand-0', 'NVIDIA', 'https://www.nvidia.com/'],
  ['brand-1', '小米', 'https://www.mi.com/'],
  ['brand-2', 'Python', 'https://www.python.org/'],
  ['brand-3', 'Oracle', 'https://www.oracle.com/'],
  ['brand-4', 'Sony', 'https://www.sony.com/'],
  ['brand-5', 'MySQL', 'https://www.mysql.com/'],
  ['brand-6', 'Angular', 'https://angular.dev/'],
  ['brand-7', '联想', 'https://www.lenovo.com/'],
  ['brand-8', 'Microsoft', 'https://www.microsoft.com/'],
  ['brand-9', 'YouTube', 'https://www.youtube.com/'],
  ['brand-10', 'Amazon', 'https://www.amazon.com/'],
  ['brand-11', 'Spotify', 'https://www.spotify.com/'],
  ['brand-12', 'Google', 'https://www.google.com/'],
  ['brand-13', 'Microsoft 365', 'https://www.microsoft.com/microsoft-365'],
  ['brand-14', 'Android', 'https://www.android.com/'],
  ['brand-15', 'PayPal', 'https://www.paypal.com/'],
  ['brand-16', 'Samsung', 'https://www.samsung.com/'],
  ['brand-17', '腾讯', 'https://www.tencent.com/zh-cn/'],
].map(([file, name, href]) => ({
  name,
  href,
  src: logoFiles['../assets/images/' + file + '.svg'],
}))

const topBrands = brands.slice(0, 9)
const bottomBrands = brands.slice(9)

function MarqueeRow({ brands, direction }) {
  return (
    <div className="case-brand-row" data-direction={direction}>
      <div className="case-brand-track">
        {[false, true].map((copy) => (
          <ul className="case-brand-group" key={copy ? 'copy' : 'original'} aria-hidden={copy || undefined}>
            {brands.map(({ name, href, src }) => (
              <li key={name}>
                <a className="case-brand-link" href={href} target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : undefined}>
                  <img src={src} alt={name} width="192" height="80" />
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

function CaseBrandMarquee() {
  return (
    <nav className="container case-brand-marquee" aria-label="品牌链接">
      <MarqueeRow brands={topBrands} direction="right" />
      <MarqueeRow brands={bottomBrands} direction="left" />
    </nav>
  )
}

const companyHighlights = [
  { icon: 'icon-information-security', title: '深耕多年', detail: '扎根西南，深耕本土市场多年' },
  { icon: 'icon-consult', title: '服务万家客户', detail: '服务各行业客户，持续创造价值' },
  { icon: 'icon-digital-integration', title: '覆盖多行业', detail: '跨行业经验，懂不同业务场景' },
  { icon: 'icon-operations-support', title: '专业团队', detail: '一支懂业务、懂技术的交付团队' },
  { icon: 'icon-software-licensing', title: '自主研发', detail: '持续技术创新，积累自主成果' },
]

function CompanyStrength() {
  return (
    <ul className="container company-strength-cards">
      {companyHighlights.map(({ icon, title, detail }) => (
        <li key={title} className="company-strength-card">
          <svg className="company-strength-icon" width="24" height="24" aria-hidden="true" focusable="false">
            <use href={'#' + icon} />
          </svg>
          <h3>{title}</h3>
          <p>{detail}</p>
        </li>
      ))}
    </ul>
  )
}

function NewsDate({ date, previewDate }) {
  return (
    <time dateTime={date ?? previewDate} title={date ? undefined : '排版示例日期'}>
      {date ?? previewDate}
    </time>
  )
}

function HomeNews({ items }) {
  const mediaId = useId()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const active = items[selectedIndex]
  if (!active) return null

  function move(step) {
    setSelectedIndex((index) => (index + step + items.length) % items.length)
  }

  return (
    <div className="container home-news">
      <div className="home-news-feature" data-video={Boolean(active.video)}>
        <div className="home-news-media" id={mediaId}>
          {active.video ? (
            <video
              key={active.id}
              src={active.video}
              poster={active.image}
              aria-label={active.title}
              controls
              playsInline
              preload="metadata"
            />
          ) : active.image && (
            <img key={active.id} src={active.image} alt={active.imageAlt ?? ''} loading="lazy" />
          )}
        </div>

        <div className="home-news-caption">
          <div className="home-news-caption-copy" aria-live="polite">
            <h3 className="home-news-headline">
              <span className="home-news-category">{active.category}</span>
              <a href={'/news-center/' + active.id}>{active.title}</a>
            </h3>
            <NewsDate date={active.date} previewDate={active.previewDate} />
          </div>
          <div className="home-news-controls">
            <button type="button" aria-label="上一条新闻" aria-controls={mediaId} onClick={() => move(-1)}>
              <svg className="home-news-arrow-prev" width="16" height="12" aria-hidden="true">
                <use href="#icon-arrow" />
              </svg>
            </button>
            <button type="button" aria-label="下一条新闻" aria-controls={mediaId} onClick={() => move(1)}>
              <svg width="16" height="12" aria-hidden="true">
                <use href="#icon-arrow" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <ul className="home-news-list">
        {items.map(({ id, title, category, date, previewDate, image }) => (
          <li key={id}>
            <a className="home-news-item" href={'/news-center/' + id}>
              <span className="home-news-thumbnail">
                {image && <img src={image} alt="" loading="lazy" />}
              </span>
              <span className="home-news-item-copy">
                <span className="home-news-headline">
                  <span className="home-news-category">{category}</span>
                  <strong>{title}</strong>
                </span>
                <NewsDate date={date} previewDate={previewDate} />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function pointOnCurve([start, control1, control2, end], progress) {
  const rest = 1 - progress
  const weights = [rest ** 3, 3 * rest ** 2 * progress, 3 * rest * progress ** 2, progress ** 3]

  return [start, control1, control2, end].reduce(([x, y], [pointX, pointY], index) => [
    x + pointX * weights[index],
    y + pointY * weights[index],
  ], [0, 0])
}

function createEdge(context, width, height, direction, color, glowColor) {
  const span = Math.min(width * 0.46, 640)
  const edge = direction === 1 ? 0 : width
  const x = (fraction) => edge + direction * span * fraction
  const y = (fraction) => direction === 1 ? height * fraction : height * (1 - fraction)
  const spacing = Math.min(height * 0.05, 22)
  const curves = Array.from({ length: 5 }, (_, index) => {
    const offset = direction * (index - 2) * spacing
    return [
      [x(-0.08), y(0.62) + offset],
      [x(0.26), y(0.21) + offset],
      [x(0.45), y(0.91) + offset],
      [x(1), y(0.47) + offset],
    ]
  })

  const glow = context.createRadialGradient(x(0.12), y(0.76), 0, x(0.12), y(0.76), span)
  glow.addColorStop(0, `rgba(${glowColor}, 0.22)`)
  glow.addColorStop(0.55, `rgba(${glowColor}, 0.08)`)
  glow.addColorStop(1, `rgba(${glowColor}, 0)`)

  const stroke = context.createLinearGradient(edge, 0, x(1), 0)
  stroke.addColorStop(0, `rgba(${color}, 0.17)`)
  stroke.addColorStop(0.55, `rgba(${color}, 0.11)`)
  stroke.addColorStop(1, `rgba(${color}, 0)`)

  return { curves, glow, stroke, color }
}

function drawDot(context, [x, y], radius, color) {
  context.beginPath()
  context.arc(x, y, radius, 0, Math.PI * 2)
  context.fillStyle = color
  context.fill()
}

function drawEdge(context, edge, elapsed, index) {
  const { curves, stroke, color } = edge
  context.strokeStyle = stroke
  context.lineWidth = 0.85

  for (const [start, control1, control2, end] of curves) {
    context.beginPath()
    context.moveTo(...start)
    context.bezierCurveTo(...control1, ...control2, ...end)
    context.stroke()
  }

  const nodes = [0.22, 0.43, 0.59]
  nodes.forEach((progress, index) => {
    drawDot(context, pointOnCurve(curves[index * 2], progress), 1.6, `rgba(${color}, 0.26)`)
  })

  const progress = (elapsed / 18 + (index === 0 ? 0.28 : 0.57)) % 1
  const opacity = Math.sin(Math.PI * progress)
  const point = pointOnCurve(curves[3], progress)
  drawDot(context, point, 5, `rgba(${color}, ${opacity * 0.08})`)
  drawDot(context, point, 2, `rgba(${color}, ${opacity * 0.48})`)
}

function prepareBackground(context, width, height, styles) {
  const primary = styles.getPropertyValue('--color-primary')
  const primaryLight = styles.getPropertyValue('--color-primary-light')
  const accent = styles.getPropertyValue('--color-accent')
  const edges = [
    createEdge(context, width, height, 1, primary, primaryLight),
    createEdge(context, width, height, -1, accent, accent),
  ]

  return (elapsed) => {
    for (const edge of edges) {
      context.fillStyle = edge.glow
      context.fillRect(0, 0, width, height)
    }
    edges.forEach((edge, index) => drawEdge(context, edge, elapsed, index))
  }
}

function CompanyStrengthBackground() {
  const canvas = useAnimatedCanvas(prepareBackground)

  return <canvas ref={canvas} className="company-strength-background" aria-hidden="true" />
}

const sections = [
  {
    id: 'core-products',
    link: { href: '/products-and-services', label: '查看产品与服务' },
    label: 'CORE PRODUCTS',
    title: '源于业务，为应用而生',
    subtitle: 'AI技术与行业经验，打造贴合实际业务的自研产品',
  },
  {
    id: 'industry-practices',
    link: { href: '/solutions', label: '查看解决方案' },
    label: 'INDUSTRY PRACTICES',
    title: '让智能在更多行业落地',
    subtitle: '结合自研产品与专业服务，推动AI在不同行业场景落地',
  },
  {
    id: 'solutions-and-case-studies',
    link: { href: '/case-studies', label: '查看案例中心' },
    label: 'SOLUTIONS & CASE STUDIES',
    title: '携手客户，走进真实应用',
    subtitle: '以行业理解与项目经验，支撑客户的数字化建设',
  },
  {
    id: 'company-strength',
    label: 'COMPANY STRENGTH',
    title: '以研发为本，以实践为证',
    subtitle: '以自主研发积累技术能力，以项目实践打磨产品与服务',
  },
  {
    id: 'news-and-updates',
    link: { href: '/news-center', label: '查看新闻中心' },
    label: 'NEWS&UPDATES',
    title: '看见创博新进展，关注AI新实践',
    subtitle: '聚焦产品迭代、技术实践与行业动态，记录AI应用进展',
  },
]

export default function HomePage() {
  return (
    <>
      <HomeBanner />
      {sections.map(({ id, label, title, subtitle, link }, index) => (
        <section
          key={id}
          id={id}
          className={index % 2 ? 'home-section home-section--alternate' : 'home-section'}
          aria-labelledby={id + '-title'}
        >
          {id === 'company-strength' && <CompanyStrengthBackground />}
          <div className="container home-section-heading">
            <div className="home-section-heading-copy">
              <p className="home-section-label" lang="en">{label}</p>
              <h2 id={id + '-title'}>{title}</h2>
              <p className="home-section-subtitle">{subtitle}</p>
            </div>
            {link && <SectionLink href={link.href} label={link.label} />}
          </div>
          {id === 'core-products' && <CoreProductsTabs />}
          {id === 'industry-practices' && <IndustryPracticesAccordion />}
          {id === 'solutions-and-case-studies' && (
            <>
              <CaseStudiesGrid />
              <CaseBrandMarquee />
            </>
          )}
          {id === 'company-strength' && <CompanyStrength />}
          {id === 'news-and-updates' && <HomeNews items={siteNews} />}
        </section>
      ))}

      <HomeContact />
    </>
  )
}

import { useEffect, useId, useRef, useState } from 'react'
import { gsap } from 'gsap'
import deploymentVisual from '../assets/images/news/deployment-validation.jpg'
import useCasesBackground from '../assets/images/futuristic-blue-user-interface-schematic-electronic-draft-server-room-information-communication-technology-background-template-design.jpg'
import BrandButton from '../components/BrandButton/BrandButton.jsx'
import HomeContact, { productTrialHref } from '../components/HomeContact/HomeContact.jsx'
import { smartDocumentAssistantCase } from './CaseStudiesPage.jsx'
import './ProductDetailPage.css'

function ProductValueCard({ item, className }) {
  return (
    <article className={className}>
      <span className="product-value-icon">
        <svg width="28" height="28" aria-hidden="true" focusable="false">
          <use href={'#' + item.icon} />
        </svg>
      </span>
      <div>
        <h3>{item.title}</h3>
        <p>{item.detail}</p>
      </div>
    </article>
  )
}

function ProductFeatureGrid({ items }) {
  return (
    <ul className="product-feature-grid" role="list">
      {items.map(({ image, imageAlt = '', title, description }) => (
        <li className="product-feature-card" key={title}>
          <div className="product-feature-media">
            {image && <img src={image} alt={imageAlt} loading="lazy" />}
          </div>
          <div className="product-feature-copy">
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

function ProductValueGrid({ items }) {
  return (
    <div className="product-value-grid">
      {items.map(({ icon, title, description }) => (
        <ProductValueCard key={title} item={{ icon, title, detail: description }} className="product-value-card" />
      ))}
    </div>
  )
}

function ProductUseCases({ items }) {
  const id = useId()
  const [activeIndex, setActiveIndex] = useState(0)
  const tabCount = items.length

  useEffect(() => {
    if (tabCount < 2) return

    const timeout = window.setTimeout(() => {
      setActiveIndex((activeIndex + 1) % tabCount)
    }, 15000)

    return () => window.clearTimeout(timeout)
  }, [activeIndex, tabCount])

  function handleTabKey(event) {
    const lastIndex = tabCount - 1
    let nextIndex

    switch (event.key) {
      case 'ArrowUp':
        nextIndex = activeIndex === 0 ? lastIndex : activeIndex - 1
        break
      case 'ArrowDown':
        nextIndex = activeIndex === lastIndex ? 0 : activeIndex + 1
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = lastIndex
        break
      default:
        return
    }

    event.preventDefault()
    setActiveIndex(nextIndex)
    event.currentTarget.querySelectorAll('[role="tab"]')[nextIndex].focus()
  }

  return (
    <div className="product-use-cases">
      <div
        className="product-use-cases-tabs"
        style={{ '--product-use-cases-tab-count': tabCount, '--product-use-cases-tab-index': activeIndex }}
        role="tablist"
        aria-label="应用场景"
        aria-orientation="vertical"
        onKeyDown={handleTabKey}
      >
        {items.map(({ label }, index) => (
          <button
            key={label}
            id={id + '-tab-' + index}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-controls={id + '-panel-' + index}
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => setActiveIndex(index)}
          >
            <span>{label}</span>
          </button>
        ))}
        <span className="product-use-cases-slider" aria-hidden="true">
          <svg width="16" height="16" focusable="false">
            <use href="#icon-guidance-arrow" />
          </svg>
        </span>
      </div>
      <div className="product-use-cases-content">
        {items.map(({ label, title, description }, index) => (
          <div
            key={label}
            className="product-use-case-panel"
            id={id + '-panel-' + index}
            role="tabpanel"
            aria-labelledby={id + '-tab-' + index}
            tabIndex={0}
            hidden={index !== activeIndex}
          >
            <h3>{title}</h3>
            <p>{description}</p>
            <BrandButton className="product-use-case-contact-link" href="/about-chuangbo#about-contact">
              立即咨询
            </BrandButton>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProductDeploymentGrid({ items, visual }) {
  return (
    <div className="product-deployment-grid" data-with-visual={Boolean(visual)}>
      {visual && (
        <figure className="product-deployment-visual">
          {visual.image && <img src={visual.image} alt="" loading="lazy" />}
          <figcaption>{visual.title}</figcaption>
        </figure>
      )}
      <div className="product-deployment-cards">
        {items.map(({ title, description }) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

function ProductIndustryCases({ items }) {
  return (
    <div className="product-industry-cases">
      {items.map(({ title, description, image, href }) => (
        <article className="product-industry-case" key={title}>
          <div className="product-industry-case-copy">
            <div className="product-industry-case-surface">
              <h3>{title}</h3>
              <p>{description}</p>
              {href && <BrandButton href={href}>查看案例详情</BrandButton>}
            </div>
          </div>
          <figure className="product-industry-case-visual">
            <div className="product-industry-case-image">
              <img src={image} alt="" loading="lazy" />
            </div>
          </figure>
        </article>
      ))}
    </div>
  )
}

export const productListPath = '/products-and-services'

const standardPermissions = ['首页问答', '文稿校对', '排版套红', '我的文档', '文档处理', '表格处理', '词库管理', '模板管理']
const officePermissions = ['智能拟稿', '知识库', '风格库', '素材库', '拟稿场景维护']
const comparisonModel = '国产大语言模型+睿见专属模型(≥14B)'

// eslint-disable-next-line react-refresh/only-export-components -- 产品列表和导航共用详情页的产品资料。
export const zhiwenProduct = {
  path: productListPath + '/ai-document',
  icon: 'icon-consult',
  title: '智文睿见',
  subtitle: '公文写作与审校一体化平台',
  bannerSubtitle: '公文 AI 智能处理平台',
  bannerDescription: '基于国产大模型的公文智能校对、排版、风险识别一体化解决方案，助力党政机关文档处理效率提升 10 倍以上。',
  summaryFeatures: [
    '智能拟稿，辅助生成公文初稿',
    '文稿校对，检查文字与格式问题',
    '智能排版，按公文格式生成版式',
  ],
  features: [
    {
      title: '智能拟稿',
      description: '从任务要求到可修改初稿。先确认场景和大纲，再形成可修改的初稿。做到有依据（政策依据权威可溯）、有风格（文风统一规范得体）、有内容支撑。',
    },
    {
      title: '文稿校对',
      description: '机器发现问题，人作出最终判断。智能识别校对问题，精准定位修改建议，支持批量处理与历史追溯，助力文稿质量提升。',
    },
    {
      title: '排版套红',
      description: '让规范进入文件。一键排版、智能套红，让公文格式更规范，红头红线自动应用，文档更专业、更权威。',
    },
    {
      title: '会议助手',
      description: '从原始录音到可核验成果。支持上传录音或实时会议，经过本地转写、智能整理，生成会议记录或会议纪要，并归档备查。',
    },
    {
      title: '文档与表格处理',
      description: '格式与数据的日常加工。系统内置文档与表格的格式转换、拆分、合并、识别与清洗能力，满足日常高频文件加工需求。',
    },
    {
      title: '组织资源与配置',
      description: '把经验沉淀为可复用资产。将公文处理过程中的知识、素材、风格、词汇与模板等资源化、标准化，持续积累组织专属能力。',
    },
  ],
  value: [
    {
      icon: 'icon-consult',
      title: '打破办文痛点',
      description: '办文不只是生成文字，而是组织知识、单位风格、校审规则和办文流程共同参与。解决时间不够、任务模糊、表达不准、校审反复的死循环。',
    },
    {
      icon: 'icon-information-security',
      title: '办文规范可控',
      description: '有依据-政策依据权威可溯；有风格-文风统一规范得体；有把关-人机协同层层把关；有沉淀-知识资产持续沉淀。',
    },
    {
      icon: 'icon-digital-integration',
      title: '全链路闭环',
      description: '从接收任务、选择场景、查找依据、生成大纲、形成初稿、文稿校对、排版套红、导出交付到分类沉淀，覆盖完整办文工作链路。',
    },
    {
      icon: 'icon-contact-information',
      title: '经验资产沉淀',
      description: '将公文处理过程中的知识、素材、风格与模板转化为标准化的可复用资产，让每一次办文成果都成为下一次高效工作的起点。',
    },
  ],
  sectionBackgrounds: { useCases: useCasesBackground },
  useCases: [
    {
      label: '党政机关',
      title: '党政机关（办文规范与政治表述的“守门员”）',
      description: '围绕通知、请示、报告等核心公文，提供从智能拟稿到一键套红的全链路服务，确保文件格式规范、表述绝对权威零差错。',
    },
    {
      label: '企事业单位',
      title: '企事业单位（内部管理与日常办公的“加速器”）',
      description: '针对规章制度、总结汇报、会议纪要等高频场景，提供会议转写整理、文档表格清洗与格式检查，沉淀企业专属知识资产。',
    },
    {
      label: '政法系统',
      title: '政法系统（安全合规与严谨核查的“防护盾”）',
      description: '基于完全离线的本地化部署，针对法律文书、案件卷宗等保密材料，进行严格的文字用词纠错与规范格式核查，保障数据不出机。',
    },
  ],
  sectionVisuals: {
    deployment: { title: '智文睿见办文终端一体机', image: deploymentVisual },
  },
  deployment: [
    {
      title: '部署方式',
      description: '完全离线，软硬一体，开箱即用。模型本地部署（国产大语言模型+睿见专属模型，总参数≥14B），业务数据不出机。',
    },
    {
      title: '安全可控',
      description: '搭载国产处理器与双卡算力（单卡≥200TOPS INT8）。支持按用户、角色和资源范围授权；独立操作日志记录关键操作，过程可追溯；机器提供辅助，正式结果由工作人员审核确认。',
    },
  ],
  comparison: [
    {
      name: '睿见S1',
      edition: '标准版',
      subtitle: '极致性价比获得AI赋能效果',
      permissions: standardPermissions,
      hardware: ['海光处理器', '单卡 280 TOPS (INT8)', '64G', '512G'],
      model: comparisonModel,
    },
    {
      name: '睿见B1',
      edition: '办公版',
      subtitle: '高性价比获得完整功能体验',
      permissions: standardPermissions,
      newPermissions: officePermissions,
      hardware: ['海光处理器', '单卡 280 TOPS (INT8)', '64G', '1T'],
      model: comparisonModel,
    },
    {
      name: '睿见M1',
      edition: '旗舰版',
      subtitle: '极致高效，性能最优，功能最全',
      permissions: standardPermissions,
      newPermissions: [...officePermissions, '会议助手'],
      hardware: ['海光处理器', '单卡 280 TOPS (INT8)', '128G', '1T'],
      model: comparisonModel,
    },
  ],
  caseStudies: [
    {
      title: smartDocumentAssistantCase.title,
      description: smartDocumentAssistantCase.detail,
      image: smartDocumentAssistantCase.detailImage,
      href: smartDocumentAssistantCase.path,
    },
  ],
}

const detailSections = [
  { key: 'features', title: '核心功能', Grid: ProductFeatureGrid },
  { key: 'value', title: '产品价值', Grid: ProductValueGrid },
  { key: 'useCases', title: '应用场景', Grid: ProductUseCases },
  { key: 'deployment', title: '部署适配', Grid: ProductDeploymentGrid },
  { key: 'caseStudies', title: '行业案例', Grid: ProductIndustryCases },
]

function ProductDetailBackground({ image }) {
  const layer = useRef(null)

  useEffect(() => {
    const background = layer.current
    const desktopMotion = window.matchMedia('(min-width: 62rem) and (prefers-reduced-motion: no-preference)')
    let frame = 0

    function update() {
      frame = 0
      const { top, bottom, height } = background.getBoundingClientRect()
      const viewport = window.innerHeight
      if (bottom <= 0 || top >= viewport) return

      const progress = (viewport - top) / (viewport + height)
      background.style.setProperty('--product-detail-parallax-progress', progress - 0.5)
    }

    function scheduleUpdate() {
      if (desktopMotion.matches && !frame) {
        frame = window.requestAnimationFrame(update)
      }
    }

    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    desktopMotion.addEventListener('change', scheduleUpdate)
    scheduleUpdate()

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      desktopMotion.removeEventListener('change', scheduleUpdate)
    }
  }, [])

  return (
    <div ref={layer} className="product-detail-background" aria-hidden="true">
      <img src={image} alt="" loading="lazy" />
    </div>
  )
}

export default function ProductDetailPage({ product }) {
  const { title, bannerSubtitle, bannerDescription, comparison } = product
  const comparisonSlider = useRef(null)
  const [activeComparisonColumn, setActiveComparisonColumn] = useState(0)
  const [highlightedColumn, setHighlightedColumn] = useState(0)

  useEffect(() => {
    const slider = comparisonSlider.current
    if (!slider) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const column = Math.min(activeComparisonColumn, comparison.length - 1)
    const tween = gsap.to(slider, {
      xPercent: column * 100,
      duration: reducedMotion ? 0 : 0.44,
      ease: 'power3.out',
      onUpdate() {
        const position = Number(gsap.getProperty(slider, 'xPercent'))
        setHighlightedColumn(Math.round(position / 100))
      },
    })

    return () => tween.kill()
  }, [activeComparisonColumn, comparison])

  function handleComparisonHover(event) {
    if (event.pointerType !== 'mouse') return

    const cell = event.target.closest('th, td')
    setActiveComparisonColumn(cell?.cellIndex > 0 ? cell.cellIndex - 1 : 0)
  }

  return (
    <>
      <header className="product-detail-banner">
        <div className="container">
          <h1>{title}</h1>
          <h2>{bannerSubtitle}</h2>
          <p>{bannerDescription}</p>
          <BrandButton className="product-detail-trial-link" href={productTrialHref}>
            申请试用
          </BrandButton>
        </div>
      </header>
      {detailSections.map(({ key, title: sectionTitle, Grid }) => {
        const items = product[key]
        const headingId = 'product-detail-' + key
        const background = product.sectionBackgrounds?.[key]
        const className = background
          ? 'product-detail-section product-detail-section--with-background'
          : 'product-detail-section'

        return (
          <section key={key} className={className} aria-labelledby={headingId}>
            {background && <ProductDetailBackground image={background} />}
            <div className="container">
              <h2 id={headingId}>{sectionTitle}</h2>
              {items?.length > 0 && (
                Grid ? (
                  <Grid key={product.path} items={items} visual={product.sectionVisuals?.[key]} />
                ) : (
                  <div className="product-detail-grid">
                    {items.map(({ title: itemTitle, description }) => (
                      <article key={itemTitle}>
                        <h3>{itemTitle}</h3>
                        <p>{description}</p>
                      </article>
                    ))}
                  </div>
                )
              )}
              {key === 'deployment' && comparison?.length > 0 && (
                <>
                  <h3 id="product-comparison-title" className="product-comparison-title">产品参数对比</h3>
                  <div className="product-comparison-scroll" role="region" aria-labelledby="product-comparison-title" tabIndex={0}>
                    <div
                      className="product-comparison-frame"
                      style={{ '--product-comparison-column-count': comparison.length }}
                    >
                      <span ref={comparisonSlider} className="product-comparison-slider" aria-hidden="true" />
                      <table
                        className="product-comparison-table"
                        aria-labelledby="product-comparison-title"
                        onPointerOver={handleComparisonHover}
                        onPointerLeave={() => setActiveComparisonColumn(0)}
                      >
                        <colgroup>
                          <col className="product-comparison-label-column" />
                          <col span={comparison.length} />
                        </colgroup>
                        <thead>
                          <tr>
                            <th scope="col" className="product-comparison-row-label">产品名称</th>
                            {comparison.map(({ name, edition, subtitle }, index) => (
                              <th key={name} scope="col" data-highlighted={highlightedColumn === index || undefined}>
                                <div className="product-comparison-name">
                                  {name}
                                  <span className="product-comparison-badge">{edition}</span>
                                </div>
                                <p className="product-comparison-subtitle">{subtitle}</p>
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row" className="product-comparison-row-label">功能权限</th>
                            {comparison.map(({ name, permissions, newPermissions }, index) => (
                              <td key={name} data-highlighted={highlightedColumn === index || undefined}>
                                <ul className="product-comparison-permissions" role="list">
                                  {permissions.map((permission) => <li key={permission}>{permission}</li>)}
                                  {newPermissions?.map((permission) => (
                                    <li key={permission}>
                                      {permission}
                                      <span className="product-comparison-badge" aria-label="新增功能">N</span>
                                    </li>
                                  ))}
                                </ul>
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <th scope="row" className="product-comparison-row-label">硬件配置</th>
                            {comparison.map(({ name, hardware: [processor, ...specifications], model }, index) => (
                              <td key={name} data-highlighted={highlightedColumn === index || undefined}>
                                <p className="product-comparison-processor">{processor}</p>
                                <p className="product-comparison-specifications">{specifications.join(' · ')}</p>
                                <p className="product-comparison-model">{model}</p>
                              </td>
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}
            </div>
          </section>
        )
      })}
      <HomeContact href="/about-chuangbo#about-contact" />
    </>
  )
}

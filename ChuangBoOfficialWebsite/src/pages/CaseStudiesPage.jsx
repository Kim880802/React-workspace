import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import softwareSupervisionImage from '../assets/images/futuristic-blue-user-interface-schematic-electronic-draft-server-room-information-communication-technology-background-template-design.jpg'
import ImageTextCard from '../components/ImageTextCard/ImageTextCard.jsx'
import smartDocumentAssistantImage from '../assets/images/371.jpg'
import documentImage from '../assets/images/news/document-proofreading.jpg'
import officeImage from '../assets/images/news/deployment-validation.jpg'
import inspectionImage from '../assets/images/news/inspection-platform.jpg'
import maintenanceImage from '../assets/images/news/system-integration-delivery.jpg'
import { useEffect, useRef, useState } from 'react'
import HomeContact from '../components/HomeContact/HomeContact.jsx'
import PageTitle from '../components/PageTitle/PageTitle.jsx'
import './CaseStudiesPage.css'

gsap.registerPlugin(useGSAP)

const pageContent = {
  title: '案例中心',
  description: '了解创博在政务办公、信创适配与业务协同等场景的项目实践。',
  featuredTitle: '精选案例',
  otherCasesTitle: '其他案例',
  industryTabsLabel: '案例行业',
  emptyMessage: '该行业暂无可展示案例，可联系创博了解相关服务。',
}

// Case content and industry configuration.
export const caseStudiesPath = '/case-studies'

const smartDocumentAssistantId = 'smart-document-assistant'

// eslint-disable-next-line react-refresh/only-export-components -- Shared case metadata for routes and other pages.
export const smartDocumentAssistantCase = {
  id: smartDocumentAssistantId,
  path: caseStudiesPath + '/' + smartDocumentAssistantId,
  image: documentImage,
  detailImage: smartDocumentAssistantImage,
  tag: '党政',
  title: '智慧公文助手项目',
  detail: '围绕党政办公中的公文拟稿、校对和格式处理提供工具支持。',
}

// eslint-disable-next-line react-refresh/only-export-components -- Shared case metadata for routes and other pages.
export const featuredCases = [
  smartDocumentAssistantCase,
  {
    image: officeImage,
    tag: '党政',
    title: '云南省政协信创协同办公系统',
    detail: '面向信创环境，建设协同办公系统，支持日常办公业务开展。',
  },
  {
    image: inspectionImage,
    tag: '纪监',
    title: '阳光检举平台项目',
    detail: '围绕纪检监察业务建设检举平台，支撑业务办理。',
  },
  {
    image: softwareSupervisionImage,
    tag: '党政',
    title: '云南省正版软件数字化监管系统',
    detail: '建设正版软件数字化监管系统，支撑软件正版化管理工作。',
  },
  {
    image: maintenanceImage,
    tag: '党政',
    title: '检察院运维管理平台',
    detail: '为检察系统的运维管理提供平台支撑。',
  },
]

const caseIndustries = [
  {
    id: 'government',
    label: '党政',
    cases: [
      {
        image: maintenanceImage,
        title: '昆明市委办公室电子政务运维项目',
        detail: '围绕电子政务系统运行提供日常运维支撑。',
      },
      {
        image: officeImage,
        title: '云南滇中新区协同办公系统',
        detail: '建设协同办公系统，支撑办公信息流转。',
      },
      {
        image: documentImage,
        title: '昆明市盘龙区信创协同办公项目',
        detail: '围绕信创协同办公及即时通讯开展建设。',
      },
    ],
  },
  {
    id: 'justice',
    label: '公检司法',
    cases: [
      {
        image: maintenanceImage,
        title: '曲靖检察院运维管理平台',
        detail: '建设运维管理平台，支持系统运行维护。',
      },
    ],
  },
  {
    id: 'discipline-inspection',
    label: '纪监',
    cases: [
      {
        image: inspectionImage,
        title: '云南省厅级纪检组信息平台扩容项目',
        detail: '围绕原有纪检信息平台提供扩容支持。',
      },
    ],
  },
  {
    id: 'enterprise',
    label: '企业',
    cases: [
      {
        image: softwareSupervisionImage,
        title: '工业互联网平台',
        detail: '围绕生产流程的数字化管理开展平台建设。',
      },
    ],
  },
  {
    id: 'healthcare',
    label: '医疗',
    cases: [
      {
        image: officeImage,
        title: '智慧医院信息系统',
        detail: '围绕就医流程与信息管理开展系统建设。',
      },
    ],
  },
  { id: 'defense', label: '军工', cases: [] },
  {
    id: 'education',
    label: '教育',
    cases: [
      {
        image: documentImage,
        title: '教育云平台',
        detail: '结合教育资源共享需求，建设数字化管理平台。',
      },
    ],
  },
  {
    id: 'research',
    label: '科研机构',
    cases: [
      {
        image: officeImage,
        title: '昆明物理研究所信创协同办公系统',
        detail: '建设信创协同办公系统，支撑研究机构日常办公。',
      },
    ],
  },
  {
    id: 'finance',
    label: '金融',
    cases: [
      {
        image: softwareSupervisionImage,
        tag: '科研机构',
        title: '金融科技平台',
        detail: '围绕金融业务数字化服务开展平台建设。',
      },
    ],
  },
  { id: 'tourism', label: '文旅', cases: [] },
]

const caseMetrics = [
  { label: '服务客户', value: '200', unit: '+' },
  { label: '成功案例', value: '500', unit: '+' },
  { label: '行业经验', value: '12', unit: '年' },
  { label: '客户满意度', value: '98', unit: '%' },
]

// Page-specific components.
function CaseMetrics() {
  return (
    <section className="case-page-metrics" aria-label="服务与项目成果">
      <dl className="container case-page-metrics-grid">
        {caseMetrics.map(({ label, value, unit }) => (
          <div className="case-page-metric" key={label}>
            <dt>{label}</dt>
            <dd>{value}<span>{unit}</span></dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function FeaturedCases() {
  return (
    <section className="case-page-featured" aria-labelledby="featured-cases-title">
      <div className="container">
        <h2 className="case-page-section-title" id="featured-cases-title">{pageContent.featuredTitle}</h2>
        <div className="case-page-featured-grid">
          {featuredCases.map((caseStudy) => (
            <ImageTextCard
              key={caseStudy.title}
              id={caseStudy.id}
              image={caseStudy.image}
              tag={caseStudy.tag}
              title={caseStudy.title}
              description={caseStudy.detail}
              href={caseStudy.path}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function OtherCases() {
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef(null)
  const tabsRef = useRef(null)
  const indicatorRef = useRef(null)

  useGSAP(() => {
    const selected = tabsRef.current.querySelector('[aria-selected="true"]')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    gsap.to(indicatorRef.current, {
      y: selected.offsetTop,
      height: selected.offsetHeight,
      duration: reduceMotion ? 0 : 0.42,
      ease: 'power3.out',
      overwrite: true,
    })
    const panel = sectionRef.current.querySelector('[role="tabpanel"]:not([hidden])')
    gsap.fromTo(panel, { x: reduceMotion ? 0 : 18, opacity: reduceMotion ? 1 : 0 }, {
      x: 0, opacity: 1, duration: reduceMotion ? 0 : 0.38,
      ease: 'power2.out', overwrite: true, clearProps: 'transform,opacity',
    })
  }, { scope: sectionRef, dependencies: [activeIndex] })

  useGSAP((context, contextSafe) => {
    const align = contextSafe(() => {
      const selected = tabsRef.current.querySelector('[aria-selected="true"]')
      gsap.set(indicatorRef.current, { y: selected.offsetTop, height: selected.offsetHeight, overwrite: true })
    })
    const observer = new ResizeObserver(align)
    observer.observe(tabsRef.current)
    return () => observer.disconnect()
  }, { scope: sectionRef })


  function handleTabKey(event) {
    const lastIndex = caseIndustries.length - 1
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
    <section ref={sectionRef} className="case-page-industries" aria-labelledby="other-cases-title">
      <div className="container">
        <h2 className="case-page-section-title" id="other-cases-title">{pageContent.otherCasesTitle}</h2>
        <div className="case-page-industry-layout">
          <div
            className="case-page-tabs" ref={tabsRef}
            role="tablist"
            aria-label={pageContent.industryTabsLabel}
            aria-orientation="vertical"
            onKeyDown={handleTabKey}
          >
            <span className="case-page-tab-indicator" ref={indicatorRef} aria-hidden="true" />
            {caseIndustries.map(({ id, label }, index) => (
              <button
                key={id}
                type="button"
                id={'case-tab-' + id}
                role="tab"
                aria-selected={index === activeIndex}
                aria-controls={'case-panel-' + id}
                tabIndex={index === activeIndex ? 0 : -1}
                onClick={() => setActiveIndex(index)}
              >
                <span className="case-page-tab-label">{label}</span>
              </button>
            ))}
          </div>
  
          <div className="case-page-industry-results">
            {caseIndustries.map(({ id, label, cases }, index) => (
              <div
                key={id}
                id={'case-panel-' + id}
                role="tabpanel"
                aria-labelledby={'case-tab-' + id}
                tabIndex={0}
                hidden={activeIndex !== index}
              >
                {cases.length > 0 ? (
                  <div className="case-page-industry-grid">
                    {cases.map(({ image, tag = label, title, detail, path }) => (
                      <ImageTextCard
                        key={title}
                        image={image}
                        tag={tag}
                        title={title}
                        description={detail}
                        href={path}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="case-page-empty">{pageContent.emptyMessage}</p>
                )}
              </div>
            ))}
          </div>
          </div>
      </div>
    </section>
  )
}

export default function CaseStudiesPage() {
  useEffect(() => {
    const target = window.location.hash.slice(1)
    if (target) document.getElementById(target)?.scrollIntoView()
  }, [])

  return (
    <>
      <PageTitle
        title={pageContent.title}
        description={pageContent.description}
      />
      <CaseMetrics />
      <FeaturedCases />
      <OtherCases />
      <HomeContact />
    </>
  )
}

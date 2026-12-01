import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import ImageTextCard from '../components/ImageTextCard/ImageTextCard.jsx'
import HorizontalImageTextCard from '../components/HorizontalImageTextCard/HorizontalImageTextCard.jsx'
import integrationNewsImage from '../assets/images/news/system-integration-delivery.jpg'
import proofreadingNewsImage from '../assets/images/news/document-proofreading.jpg'
import inspectionNewsImage from '../assets/images/news/inspection-platform.jpg'
import deploymentNewsImage from '../assets/images/news/deployment-validation.jpg'
import { useRef, useState } from 'react'
import HomeContact from '../components/HomeContact/HomeContact.jsx'
import PageTitle from '../components/PageTitle/PageTitle.jsx'
import './NewsCenterPage.css'

gsap.registerPlugin(useGSAP)

const pageContent = {
  title: '新闻中心',
  description: '关注产品更新、技术实践与行业动态，了解创博的新进展。',
  categories: ['全部', '创博动态', '产品动态', '行业资讯'],
  pageSize: 7,
  recommendationLimit: 2,
  listLabel: '新闻列表',
  filtersLabel: '新闻分类',
  sidebarLabel: '推荐与通知',
  recommendationsLabel: '推荐内容',
  noticesTitle: '创博公告',
  emptyMessage: '暂无该分类的新闻。',
  paginationLabel: '新闻分页',
  previousPage: '上一页',
  nextPage: '下一页',
  exampleLabel: '示例',
  previewDateLabel: '排版示例日期',
}

const { categories, pageSize } = pageContent

// News content is maintained here and shared with the home page and navigation.
// eslint-disable-next-line react-refresh/only-export-components
export const siteNews = [
  {
    id: 'system-integration-delivery-handbook',
    image: integrationNewsImage,
    category: '业内新闻',
    previewDate: '2026-11-25',
    title: '创博更新系统集成交付手册',
    detail: '补充方案评估、部署验证及运维交接的工作清单。',
  },
  {
    id: 'document-proofreading-examples',
    image: proofreadingNewsImage,
    category: '产品动态',
    previewDate: '2026-11-22',
    title: '创博补充公文智能校对应用示例',
    detail: '展示常见格式检查、辅助拟稿与排版流程。',
    isExample: true,
  },
  {
    id: 'inspection-platform-demo',
    image: inspectionNewsImage,
    category: '产品动态',
    previewDate: '2026-11-19',
    title: '创博整理巡视巡察平台演示资料',
    detail: '梳理巡前准备、巡中辅助与巡后整理的使用场景。',
    isExample: true,
  },
  {
    id: 'deployment-validation-checklist',
    image: deploymentNewsImage,
    category: '行业资讯',
    previewDate: '2026-11-16',
    title: '创博整理项目部署验证清单',
    detail: '汇总环境检查、功能验证与上线交接的常用步骤。',
    isExample: true,
  },
]

const newsCenterNotices = [
  {
    id: 'holiday-service-notice',
    category: '创博动态',
    previewDate: '2026-11-12',
    title: '节假日服务安排',
    detail: '节假日期间的服务时间、值班联系人及紧急事项办理方式，以正式发布的服务通知为准。',
    isExample: true,
  },
  {
    id: 'service-contact-notice',
    category: '创博动态',
    previewDate: '2026-11-09',
    title: '项目服务咨询说明',
    detail: '项目实施、系统运维及业务咨询可通过网站页脚的业务邮箱和联系电话联系创博。',
    isExample: true,
  },
]

const newsCenterExamples = [
  ...newsCenterNotices,
  {
    id: 'document-template-practices',
    category: '产品动态',
    previewDate: '2026-11-06',
    title: '公文模板与排版校验实践',
    detail: '介绍常用公文模板的调用方式，以及版式检查、问题提示和修改复核的操作流程。',
    isExample: true,
  },
  {
    id: 'digital-office-integration-notes',
    category: '行业资讯',
    previewDate: '2026-11-03',
    title: '政务办公系统协同建设要点',
    detail: '从业务梳理、系统对接及信创适配出发，整理数字化办公项目常见的实施与交接事项。',
    isExample: true,
  },
]

// eslint-disable-next-line react-refresh/only-export-components -- Article routes and detail pages share this catalog.
export const newsArticles = [...siteNews, ...newsCenterExamples].map((item) => (
  { ...item, category: item.category === '业内新闻' ? '创博动态' : item.category, path: '/news-center/' + item.id }
))

// Page-specific components.
function NewsCategoryTabs({ value, onChange }) {
  const tabsRef = useRef(null)
  const lineRef = useRef(null)

  function linePosition() {
    const button = tabsRef.current.querySelector('[aria-pressed="true"]')
    const vertical = window.matchMedia('(min-width: 48rem)').matches
    return {
      x: vertical ? 0 : button.offsetLeft,
      y: vertical ? button.offsetTop : button.offsetTop + button.offsetHeight - 2,
      width: vertical ? 2 : button.offsetWidth,
      height: vertical ? button.offsetHeight : 2,
    }
  }

  useGSAP(() => {
    gsap.to(lineRef.current, {
      ...linePosition(),
      duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.4,
      ease: 'power3.out',
      overwrite: true,
    })
  }, { scope: tabsRef, dependencies: [value] })

  useGSAP((context, contextSafe) => {
    const align = contextSafe(() => gsap.set(lineRef.current, { ...linePosition(), overwrite: true }))
    const observer = new ResizeObserver(align)
    observer.observe(tabsRef.current)
    return () => observer.disconnect()
  }, { scope: tabsRef })

  return (
    <div className="news-center-filters" ref={tabsRef} role="group" aria-label={pageContent.filtersLabel}>
      <span className="news-center-filter-line" ref={lineRef} aria-hidden="true" />
      {categories.map((label) => (
        <button key={label} type="button" aria-pressed={label === value} onClick={() => onChange(label)}>
          {label}
        </button>
      ))}
    </div>
  )
}

function NewsImage({ image }) {
  const [failedImage, setFailedImage] = useState(null)

  return image && image !== failedImage ? (
    <img src={image} alt="" loading="lazy" onError={() => setFailedImage(image)} />
  ) : (
    <svg className="news-center-placeholder" width="40" height="40" viewBox="0 0 96 96" aria-hidden="true">
      <use href="#logo-news-placeholder" />
    </svg>
  )
}

function NewsDate({ date, previewDate }) {
  return <time dateTime={date ?? previewDate} title={date ? undefined : pageContent.previewDateLabel}>{date ?? previewDate}</time>
}

function NewsListItem({ item }) {
  return (
    <li>
      <HorizontalImageTextCard
        media={<NewsImage image={item.image} />}
        tag={item.category}
        title={item.title}
        description={item.detail}
        metadata={<NewsDate date={item.date} previewDate={item.previewDate} />}
        href={item.path}
      />
    </li>
  )
}

export function NewsRecommendations({ items = newsArticles }) {
  const recommended = items.filter(({ video }) => video)
    .concat(items.filter(({ image, video }) => image && !video)).slice(0, pageContent.recommendationLimit)

  return (
    <aside className="news-center-sidebar" aria-label={pageContent.sidebarLabel}>
      {recommended.length > 0 && (
        <section className="news-center-side-section" aria-label={pageContent.recommendationsLabel}>
          {recommended.map(({ id, title, image }) => (
            <ImageTextCard
              key={id}
              className="news-center-recommendation-card"
              image={image}
              title={title}
              href={'/news-center/' + id}
            />
          ))}
        </section>
      )}

      <section className="news-center-side-section" aria-labelledby="news-notices">
        <h2 id="news-notices">{pageContent.noticesTitle}</h2>
        <ul className="news-center-notices">
          {newsCenterNotices.map(({ id, title, previewDate }) => (
            <li key={id}>
              <a href={'/news-center/' + id}>
                <span>{title}</span>
                <span className="news-center-note">{pageContent.exampleLabel}</span>
                <NewsDate previewDate={previewDate} />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  )
}

export default function NewsCenterPage() {
  const [category, setCategory] = useState('全部')
  const [page, setPage] = useState(1)
  const list = useRef(null)
  const filtered = category === '全部' ? newsArticles : newsArticles.filter((item) => item.category === category)
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const visibleItems = filtered.slice((page - 1) * pageSize, page * pageSize)

  function selectCategory(nextCategory) {
    setCategory(nextCategory)
    setPage(1)
  }

  function selectPage(nextPage) {
    setPage(nextPage)
    list.current.scrollIntoView({ block: 'start' })
  }

  return (
    <>
      <PageTitle
        title={pageContent.title}
        description={pageContent.description}
      />
      <div className="container news-center-content">
        <div className="news-center-workspace">
          <div className="news-center-filter-rail">
            <NewsCategoryTabs value={category} onChange={selectCategory} />
          </div>
          <div className="news-center-layout">
          <section className="news-center-main" ref={list} aria-label={pageContent.listLabel}>


            <div className="news-center-results">
              {visibleItems.length ? (
                <ul className="news-center-list">
                  {visibleItems.map((item) => <NewsListItem key={item.id} item={item} />)}
                </ul>
              ) : <p className="news-center-empty">{pageContent.emptyMessage}</p>}

              <nav className="news-center-pagination" aria-label={pageContent.paginationLabel}>
                <button type="button" disabled={page === 1} onClick={() => selectPage(page - 1)}>{pageContent.previousPage}</button>
                {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
                  <button
                    key={number}
                    type="button"
                    aria-label={'第 ' + number + ' 页'}
                    aria-current={number === page ? 'page' : undefined}
                    onClick={() => selectPage(number)}
                  >
                    {number}
                  </button>
                ))}
                <button type="button" disabled={page === pageCount} onClick={() => selectPage(page + 1)}>{pageContent.nextPage}</button>
              </nav>
            </div>
          </section>

          <NewsRecommendations />
        </div>
        </div>

      </div>
      <HomeContact />
    </>
  )
}

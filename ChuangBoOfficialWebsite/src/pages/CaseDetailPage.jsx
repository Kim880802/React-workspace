import HomeContact from '../components/HomeContact/HomeContact.jsx'
import ImageTextCard from '../components/ImageTextCard/ImageTextCard.jsx'
import officeImage from '../assets/images/news/deployment-validation.jpg'
import inspectionImage from '../assets/images/news/inspection-platform.jpg'
import maintenanceImage from '../assets/images/news/system-integration-delivery.jpg'
import softwareSupervisionImage from '../assets/images/futuristic-blue-user-interface-schematic-electronic-draft-server-room-information-communication-technology-background-template-design.jpg'
import smartDocumentAssistantImage from '../assets/images/371.jpg'
import PageTitle from '../components/PageTitle/PageTitle.jsx'
import { caseStudiesPath } from './CaseStudiesPage.jsx'
import './CaseDetailPage.css'

const parent = { href: caseStudiesPath, label: '案例中心' }

// Article fields are maintained here; list and route metadata remain shared.
const caseArticles = {
  'smart-document-assistant': {
    articleTitle: '智慧公文助手项目',
    implementationTime: '2026-12-01',
    contentHtml: `
      <p>智慧公文助手围绕党政机关日常办文场景，将公文拟稿、文稿校对与格式处理串联起来，为文档处理提供一体化工具支持。</p>
      <p>在公文起草环节，辅助整理思路与形成初稿；在审校环节，辅助检查文字和格式问题；在排版环节，支持按公文格式整理文档，方便工作人员继续核验、修改与交付。</p>
      <figure>
        <img src="${smartDocumentAssistantImage}" alt="智慧公文助手项目展示" loading="lazy" />
        <figcaption>智慧公文助手项目展示</figcaption>
      </figure>
      <p>方案以实际办文流程为基础，让智能辅助融入日常工作。工作人员可以结合具体业务要求，对拟稿内容、审校建议和排版结果进行确认，衔接后续办公流程。</p>
    `,
    },
}

// Cards displayed in the "其他案例" section, maintained on this page.
const relatedCases = [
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

export default function CaseDetailPage({ caseStudy }) {
  const { title, detail, image, detailImage = image } = caseStudy
  const { articleTitle = title, implementationTime, contentHtml } = caseArticles[caseStudy.id] ?? {}

  return (
    <>
      <PageTitle title={title} parent={parent} breadcrumbLabel="案例详情" />
      <section className="case-detail" aria-labelledby="case-detail-advantages">
        <div className="container">
          <h2 className="case-detail-section-title" id="case-detail-advantages">方案优势</h2>
          <article className="case-detail-article" aria-labelledby="case-detail-article-title">
            <header className="case-detail-article-header">
              <h3 id="case-detail-article-title">{articleTitle}</h3>
              <p className="case-detail-meta">
                实施时间：{implementationTime ? <time dateTime={implementationTime}>{implementationTime}</time> : <span>待补充</span>}
              </p>
            </header>
            {contentHtml ? (
              // Local article HTML is trusted. Future editor/API content must be sanitized before publishing.
              <div className="case-detail-content" dangerouslySetInnerHTML={{ __html: contentHtml }} />
            ) : (
              <div className="case-detail-content">
                <p>{detail}</p>
                {detailImage && <figure><img src={detailImage} alt={title + '项目展示'} loading="lazy" /></figure>}
              </div>
            )}
          </article>
        </div>
      </section>
      <section className="case-detail-related" aria-labelledby="case-detail-related-title">
        <div className="container">
          <h2 id="case-detail-related-title">其他案例</h2>
          <div className="case-detail-related-grid">
            {relatedCases.map((relatedCase) => (
              <ImageTextCard
                key={relatedCase.title}
                image={relatedCase.image}
                tag={relatedCase.tag}
                title={relatedCase.title}
                description={relatedCase.detail}
                href={caseStudy.path}
              />
            ))}
          </div>
        </div>
      </section>
      <HomeContact />
    </>
  )
}

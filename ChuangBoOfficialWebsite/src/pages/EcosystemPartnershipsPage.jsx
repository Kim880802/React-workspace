import ImageTextCard from '../components/ImageTextCard/ImageTextCard.jsx'
import documentImage from '../assets/images/news/document-proofreading.jpg'
import deploymentImage from '../assets/images/news/deployment-validation.jpg'
import BrandButton from '../components/BrandButton/BrandButton.jsx'
import HomeContact from '../components/HomeContact/HomeContact.jsx'
import PageTitle from '../components/PageTitle/PageTitle.jsx'
import './EcosystemPartnershipsPage.css'

const pageContent = {
  title: '生态合作',
  description: '携手生态伙伴，推进产品适配、技术协作与联合交付。',
  modesTitle: '合作模式',
  supportTitle: '伙伴权益',
  casesTitle: '合作案例',
  casesLink: { href: '/case-studies', label: '查看案例中心' },
}

const modes = [
  {
    icon: 'icon-xinchuang-compatibility',
    title: '技术适配',
    detail: '围绕国产软硬件和行业平台开展兼容性测试、接口对接与部署验证。',
  },
  {
    icon: 'icon-digital-integration',
    title: '方案共研',
    detail: '结合伙伴的行业经验与创博的自研产品，共同梳理业务需求、设计方案和验证关键场景。',
  },
  {
    icon: 'icon-operations-support',
    title: '项目协同',
    detail: '明确双方分工，协同推进项目实施、验收交付与后续运维。',
  },
]

const support = [
  {
    icon: 'icon-software-licensing',
    title: '产品资料与培训',
    detail: '交流产品资料和使用经验，帮助伙伴熟悉适用场景与部署方式。',
  },
  {
    icon: 'icon-xinchuang-compatibility',
    title: '技术对接与验证',
    detail: '共同核对适配需求、测试环境和接口方案，梳理待解决的问题。',
  },
  {
    icon: 'icon-digital-integration',
    title: '联合方案支持',
    detail: '共同准备场景演示和方案材料，帮助客户了解方案如何解决业务问题。',
  },
  {
    icon: 'icon-operations-support',
    title: '实施与运维协作',
    detail: '结合项目分工，协商实施交接、问题处理及后续维护安排。',
  },
]

const cases = [
  {
    image: documentImage,
    tag: '政务办公',
    href: '/case-studies/smart-document-assistant',
    title: '政务办公协同',
    detail: '结合公文审校与业务系统对接，验证公文从起草到流转的关键环节。',
  },
  {
    image: deploymentImage,
    tag: '信创适配',
    href: '/case-studies/smart-document-assistant',
    title: '信创适配与交付',
    detail: '围绕软硬件兼容性、部署验证与系统交接，协同制定项目实施方案。',
  },
]

function IconCard({ item, className }) {
  return (
    <article className={className}>
      <span className="partnerships-icon">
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

function PartnershipsContent() {
  return (
    <>
      <section className="partnerships-section" aria-labelledby="partnerships-modes-title">
        <div className="container">
          <h2 id="partnerships-modes-title">{pageContent.modesTitle}</h2>
          <div className="partnerships-mode-grid">
            {modes.map((item) => <IconCard key={item.title} item={item} className="partnerships-mode" />)}
          </div>
        </div>
      </section>

      <section className="partnerships-section partnerships-section--tinted" aria-labelledby="partnerships-support-title">
        <div className="container">
          <h2 id="partnerships-support-title">{pageContent.supportTitle}</h2>
          <div className="partnerships-support-grid">
            {support.map((item) => <IconCard key={item.title} item={item} className="partnerships-support" />)}
          </div>
        </div>
      </section>

      <section className="partnerships-section" aria-labelledby="partnerships-cases-title">
        <div className="container">
          <h2 id="partnerships-cases-title">{pageContent.casesTitle}</h2>
          <div className="partnerships-case-grid">
            {cases.map(({ title, detail, image, tag, href }) => (
              <ImageTextCard
                key={title}
                image={image}
                tag={tag}
                href={href}
                title={title}
                description={detail}
              />
            ))}
          </div>
          <BrandButton className="partnerships-cases-link" href={pageContent.casesLink.href}>{pageContent.casesLink.label}</BrandButton>
        </div>
      </section>
    </>
  )
}

export default function EcosystemPartnershipsPage() {
  return (
    <>
      <PageTitle title={pageContent.title} description={pageContent.description} />
      <PartnershipsContent />
      <HomeContact />
    </>
  )
}

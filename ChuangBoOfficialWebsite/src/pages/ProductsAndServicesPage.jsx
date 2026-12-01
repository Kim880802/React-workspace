import HomeContact from '../components/HomeContact/HomeContact.jsx'
import PageTitle from '../components/PageTitle/PageTitle.jsx'
import { zhiwenProduct } from './ProductDetailPage.jsx'
import './ProductsAndServicesPage.css'

const products = [
  {
    ...zhiwenProduct,
    features: zhiwenProduct.summaryFeatures,
  },
  {
    icon: 'icon-information-security',
    title: '智巡睿见',
    subtitle: '面向巡视巡察的一体化业务平台',
    features: [
      '支持多种数据接入方式，集中管理巡察资料',
      '通过分析中心辅助发现和梳理问题线索',
      '覆盖巡前准备、巡中辅助和巡后整理',
    ],
  },
  {
    icon: 'icon-operations-support',
    title: '智谈睿见',
    subtitle: '走读式谈话智能辅助系统',
    features: [
      '谈话登记，统一记录谈话基本信息',
      '谈话管控，协助跟进谈话过程',
      '录音转写，便于整理谈话记录',
    ],
  },
  {
    icon: 'icon-digital-integration',
    title: '智析睿见',
    subtitle: '基于国产大模型的知识与业务辅助平台',
    features: [
      '智能问答与检索，查找知识库内容',
      '文件处理与内容生成，辅助整理业务材料',
      '数据分析，辅助提取和梳理业务信息',
    ],
  },
]

export default function ProductsAndServicesPage() {
  return (
    <>
      <PageTitle
        title="产品与服务"
        description="围绕政务与行业业务，提供自研 AI 产品、系统集成与运维服务。"
      />
      <section className="products-page-section" aria-label="自研产品">
        <div className="container products-page-grid">
          {products.map(({ icon, title, subtitle, features, path }) => {
            const Card = path ? 'a' : 'article'
            const linkProps = path ? {
              href: path,
              target: '_blank',
              rel: 'noopener noreferrer',
              'aria-label': title + '，' + subtitle + '（在新标签页打开）',
            } : {}

            return (
              <Card key={title} className="products-page-card" {...linkProps}>
                <div className="products-page-card-heading">
                  <span className="products-page-icon">
                    <svg width="24" height="24" aria-hidden="true" focusable="false">
                      <use href={'#' + icon} />
                    </svg>
                  </span>
                  <h2>{title}</h2>
                  <p>{subtitle}</p>
                </div>
                <ul>
                  {features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </Card>
            )
          })}
        </div>
      </section>
      <HomeContact />
    </>
  )
}

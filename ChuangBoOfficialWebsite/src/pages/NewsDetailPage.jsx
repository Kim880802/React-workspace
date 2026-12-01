import HorizontalImageTextCard from '../components/HorizontalImageTextCard/HorizontalImageTextCard.jsx'
import HomeContact from '../components/HomeContact/HomeContact.jsx'
import PageTitle from '../components/PageTitle/PageTitle.jsx'
import { NewsRecommendations, newsArticles } from './NewsCenterPage.jsx'
import './NewsCenterPage.css'
import './NewsDetailPage.css'

const pageContent = {
  title: '新闻详情',
  parent: { href: '/news-center', label: '新闻中心' },
  backLabel: '返回新闻中心',
  previousLabel: '上一条新闻',
  nextLabel: '下一条新闻',
}

// Rich text article bodies are maintained here. Sanitize future editor/API HTML before publication.
const articleContent = {
  'system-integration-delivery-handbook': {
    contentHtml: `
      <p>系统集成项目涉及方案评估、部署验证及运维交接等多个环节。本次交付手册围绕这些工作补充清单，方便项目团队逐项确认实施要求。</p>
      <h3>围绕交付流程整理工作清单</h3>
      <ul>
        <li><strong>方案评估：</strong>梳理业务需求、系统环境与对接事项，明确实施范围。</li>
        <li><strong>部署验证：</strong>核对环境配置、功能验证及问题记录，便于开展交付复核。</li>
        <li><strong>运维交接：</strong>整理系统资料、运行说明和后续支持事项，衔接日常维护。</li>
      </ul>
      <p>项目团队可结合具体业务要求完善清单，保留实施记录，支持后续的问题跟进和运行维护。</p>
    `,
  },
  'document-proofreading-examples': {
    contentHtml: `
      <p>公文处理既需要关注内容表达，也需要核验文件格式。本组应用示例围绕常见格式检查、辅助拟稿与排版流程展开。</p>
      <h3>从拟稿到复核的使用流程</h3>
      <ol>
        <li>根据办文任务整理要求，形成可修改的初稿。</li>
        <li>通过校对工具辅助检查文字与格式问题。</li>
        <li>结合排版结果开展人工复核，确认后继续后续办公流程。</li>
      </ol>
      <p>示例用于说明操作方式，具体内容和格式应根据实际业务要求核验。</p>
    `,
  },
  'inspection-platform-demo': {
    contentHtml: `
      <p>巡视巡察平台演示资料按巡前、巡中和巡后三个阶段整理，便于了解不同环节的使用场景。</p>
      <h3>按工作阶段梳理场景</h3>
      <ul>
        <li><strong>巡前准备：</strong>整理工作资料与业务要求。</li>
        <li><strong>巡中辅助：</strong>围绕业务办理记录信息，辅助资料查询与整理。</li>
        <li><strong>巡后整理：</strong>归集过程资料，支持后续跟踪工作。</li>
      </ul>
      <p>演示内容可用于了解平台的基本流程，具体使用范围以项目实际配置为准。</p>
    `,
  },
  'deployment-validation-checklist': {
    contentHtml: `
      <p>部署验证清单围绕环境检查、功能验证与上线交接整理常用步骤，帮助团队在实施过程中逐项核对。</p>
      <h3>部署验证的关注事项</h3>
      <ul>
        <li>检查部署环境及基础配置，记录待确认事项。</li>
        <li>按业务流程验证功能，整理问题与复核结果。</li>
        <li>汇总上线资料和交接说明，确认后续支持方式。</li>
      </ul>
      <p>清单可根据项目规模、系统环境和业务要求进一步补充。</p>
    `,
  },
  'holiday-service-notice': {
    contentHtml: `
      <p>节假日期间如需业务咨询或项目支持，请通过网站公布的联系方式联系创博。</p>
      <p>咨询时可说明项目名称、事项描述及回访联系方式，便于工作人员了解需求。</p>
      <blockquote>具体服务时间、值班联系人及紧急事项办理方式，以正式发布的服务通知为准。</blockquote>
    `,
  },
  'service-contact-notice': {
    contentHtml: `
      <p>项目实施、系统运维及业务咨询，可通过网站页脚的业务邮箱和联系电话联系创博。</p>
      <h3>咨询信息准备</h3>
      <p>建议提供项目或产品名称、需要协助的事项，以及联系人和联系电话。如涉及系统问题，可一并说明发生时间与操作步骤。</p>
    `,
  },
  'document-template-practices': {
    contentHtml: `
      <p>公文模板与排版校验实践围绕模板调用、版式检查及修改复核展开，便于了解常见文档处理方式。</p>
      <ol>
        <li>根据文种和实际要求选择合适的模板。</li>
        <li>检查版式与格式信息，查看问题提示。</li>
        <li>对修改结果进行人工复核，确认文档符合使用要求。</li>
      </ol>
    `,
  },
  'digital-office-integration-notes': {
    contentHtml: `
      <p>政务办公系统协同建设需要结合业务流程、系统对接与信创适配要求，明确各环节的实施和交接事项。</p>
      <h3>从业务梳理到运行交接</h3>
      <p>实施前整理业务流程和系统接口需求；实施过程中记录适配、联调与验证事项；交接时归集运行资料，明确日常维护和后续支持方式。</p>
    `,
  },
}

export default function NewsDetailPage({ article }) {
  const contentHtml = article.contentHtml ?? articleContent[article.id]?.contentHtml
  const date = article.date ?? article.previewDate
  const articleIndex = newsArticles.findIndex(({ id }) => id === article.id)
  const adjacentNews = articleIndex < 0 ? [] : [
    { label: pageContent.previousLabel, rel: 'prev', item: newsArticles[articleIndex - 1] },
    { label: pageContent.nextLabel, rel: 'next', item: newsArticles[articleIndex + 1] },
  ].filter(({ item }) => item)

  return (
    <>
      <PageTitle title={pageContent.title} parent={pageContent.parent} />
      <div className="container news-center-content">
        <div className="news-center-layout">
          <div className="news-detail-main">
            <article className="news-detail-article" aria-labelledby="news-detail-title">
              <header className="news-detail-header">
                <h2 id="news-detail-title">{article.title}</h2>
                <div className="news-detail-meta">
                  <span className="news-center-category">{article.category}</span>
                  <time dateTime={date}>{date}</time>
                </div>
              </header>
              <div className="news-detail-content">
                <p className="news-detail-lead">{article.detail}</p>
                {article.video ? (
                  <video src={article.video} poster={article.image} controls playsInline preload="metadata" aria-label={article.title} />
                ) : article.image && (
                  <figure><img src={article.image} alt={article.imageAlt ?? ''} /></figure>
                )}
                {contentHtml && <div dangerouslySetInnerHTML={{ __html: contentHtml }} />}
              </div>
              <footer className="news-detail-footer">
                <a href={pageContent.parent.href}>{pageContent.backLabel}</a>
              </footer>
            </article>
            {adjacentNews.length > 0 && (
              <nav className="news-detail-adjacent" aria-label="上下条新闻">
                {adjacentNews.map(({ label, rel, item }) => (
                  <div className="news-detail-adjacent-item" data-direction={rel} key={rel}>
                    <p className="news-detail-adjacent-label">{label}</p>
                  <HorizontalImageTextCard
                    rel={rel}
                    image={item.image}
                    imageAlt={item.imageAlt ?? ''}
                    media={item.image ? undefined : (
                      <svg className="news-center-placeholder" width="40" height="40" viewBox="0 0 96 96" aria-hidden="true">
                        <use href="#logo-news-placeholder" />
                      </svg>
                    )}
                    title={item.title}
                    description={item.detail}
                    href={item.path}
                  />
                  </div>
                ))}
              </nav>
            )}
          </div>
          <NewsRecommendations />
        </div>
      </div>
      <HomeContact />
    </>
  )
}

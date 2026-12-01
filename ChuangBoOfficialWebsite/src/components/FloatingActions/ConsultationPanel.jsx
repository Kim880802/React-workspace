const phoneHref = 'tel:087163603377'
const emailHref = 'mailto:cb@cbxxjs.cn'
const contactHref = '/about-chuangbo#about-contact'

const options = [
  {
    icon: 'icon-business-inquiries',
    title: '业务咨询',
    description: '电话沟通解决您的问题和需求。',
    href: phoneHref,
  },
  {
    icon: 'icon-product-trial',
    title: '产品试用',
    description: '登记需求，预约演示或试用。',
    href: contactHref,
  },
  {
    icon: 'icon-join-us',
    title: '加入创博',
    description: '携手将 AI 融入真实业务。',
    href: emailHref + '?subject=' + encodeURIComponent('加入创博'),
  },
]

function PanelIcon({ name }) {
  return (
    <span className="floating-actions-panel-icon">
      <svg width="18" height="18" aria-hidden="true" focusable="false">
        <use href={'#' + name} />
      </svg>
    </span>
  )
}

export default function ConsultationPanel({ id, open, wechatQrSrc }) {
  return (
    <div className="floating-actions-panel-offset" data-open={open} inert={!open}>
      <div id={id} className="floating-actions-panel" role="region" aria-label="咨询信息">
        {options.map(({ icon, title, description, href, onClick }) => (
          <a className="floating-actions-panel-row floating-actions-panel-row--option" key={title} href={href} onClick={onClick}>
            <PanelIcon name={icon} />
            <div>
              <strong>{title}</strong>
              <p>{description}</p>
            </div>
            <svg className="floating-actions-panel-guide" width="16" height="16" aria-hidden="true" focusable="false">
              <use href="#icon-guidance-arrow" />
            </svg>
          </a>
        ))}
        <div className="floating-actions-panel-row">
          <PanelIcon name="icon-contact-information" />
          <dl className="floating-actions-contact-details">
            <dt>地址</dt>
            <dd>云南省昆明市盘龙区万华路96号天宇创智中心28楼</dd>
            <dt>电话</dt>
            <dd><a href={phoneHref}>0871-63603377</a></dd>
            <dt>邮编</dt>
            <dd>650224</dd>
            <dt>邮箱</dt>
            <dd><a href={emailHref}>cb@cbxxjs.cn</a></dd>
          </dl>
        </div>
        <div className="floating-actions-panel-qr">
          {wechatQrSrc ? (
            <img src={wechatQrSrc} width="96" height="96" alt="创博信息技术服务号二维码" />
          ) : (
            <span className="floating-actions-qr-placeholder">待补充</span>
          )}
          <div className="floating-actions-panel-qr-copy">
            <strong>创博信息技术•服务号</strong>
            <p>深耕信创与数字应用，助力业务数字化升级。</p>
          </div>
        </div>
      </div>
    </div>
  )
}

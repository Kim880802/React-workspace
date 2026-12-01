import ContactWaveBackground from '../ContactWaveBackground/ContactWaveBackground.jsx'
import './HomeContact.css'

export const contactEmailHref = 'mailto:cb@cbxxjs.cn'
export const productTrialHref = contactEmailHref + '?subject=' + encodeURIComponent('产品试用申请') +
  '&body=' + encodeURIComponent('公司名称：\n联系人：\n联系电话：\n希望试用的产品及需求：')

export default function HomeContact({ href = '/about-chuangbo' }) {
  return (
    <section id="home-contact" className="home-contact" aria-labelledby="home-contact-title">
      <ContactWaveBackground />
      <div className="container home-contact-inner">
        <div>
          <h2 id="home-contact-title">智创未来，专享价值—为每位客户创造自主可控的智慧力量</h2>
          <p>产品咨询 • 方案定制 • 项目实施 • 技术服务联系我们，获取AI定制化解决方案</p>
        </div>
        <a className="home-contact-link" href={href}>
          立即咨询
          <span className="home-contact-sparkles" aria-hidden="true">
            {Array.from({ length: 6 }, (_, index) => (
              <svg key={index} className="home-contact-star" width="16" height="17" focusable="false">
                <use href="#icon-sparkle" />
              </svg>
            ))}
          </span>
        </a>
      </div>
    </section>
  )
}

import './SiteFooter.css'

const footerGroups = [
  {
    title: '产品中心',
    href: '/products-and-services',
    links: [['智巡睿见'], ['智析睿见'], ['智文睿见'], ['智谈睿纪']],
  },
  {
    title: '解决方案',
    href: '/solutions',
    links: [['政务数字化解决方案'], ['巡视巡察解决方案'], ['纪检监察解决方案']],
  },
  {
    title: '案例中心',
    links: [
      ['精选案例', '/#solutions-and-case-studies'],
      ['覆盖行业', '/#industry-practices'],
    ],
  },
  {
    title: '新闻中心',
    href: '/news-center',
    links: [['创博动态'], ['行业资讯'], ['技术分享']],
  },
  {
    title: '关于创博',
    href: '/about-chuangbo',
    links: [['公司简介'], ['发展历程'], ['企业文化'], ['团队介绍'], ['资质荣誉'], ['联系我们', '#footer-contact']],
  },
]

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer-main">
          <div className="site-footer-company">
            <a className="site-footer-logo" href="/" aria-label="创博官网首页">
              <svg width="155.16" height="40" viewBox="0 0 139.643 36" aria-hidden="true" focusable="false">
                <use href="#logo-chuangbo" />
              </svg>
            </a>
            <p className="site-footer-slogan">以专业AI数字化能力 • 赋能政企高质量发展</p>
            <address id="footer-contact" className="site-footer-contact">
              <p>业务咨询：<a href="mailto:cb@cbxxjs.cn">cb@cbxxjs.cn</a></p>
              <p>联系电话：<a href="tel:087163603377">0871-63603377</a></p>
              <p>公司地址：云南省昆明市盘龙区万华路96号天宇创智中心28楼</p>
            </address>
          </div>

          <nav className="site-footer-nav" aria-label="页脚导航">
            {footerGroups.map(({ title, href, links }) => (
              <div key={title}>
                <h2>{title}</h2>
                <ul>
                  {links.map(([label, target = href]) => (
                    <li key={label}><a href={target}>{label}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="site-footer-bottom">
          <div className="site-footer-copyright">
            <span>云南创博信息技术有限公司</span>
            <span lang="en">ChunagBo Technology Co.,Ltd</span>
            <span>版权所有©云南创博</span>
          </div>
          <div className="site-footer-registration">
            <span>ICP备案/许可证号：滇ICP备88888888号</span>
            <span>滇公网安备44444444444444号</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
